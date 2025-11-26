import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import MapboxDirections from '@mapbox/mapbox-gl-directions/dist/mapbox-gl-directions';
import '@mapbox/mapbox-gl-directions/dist/mapbox-gl-directions.css';
import { getFilteredBuildings, CAMPUS_CENTER, type Building } from '@/data/campusBuildings';
import { BuildingInfo } from './BuildingInfo';
import { MapControls } from './MapControls';
//import { LocationMarker } from './LocationMarker';
import { useTextToSpeech } from '@/hooks/useTextToSpeech';

// Mapbox token
const MAPBOX_TOKEN = 'pk.eyJ1Ijoic2lobGUtbWF0aG9sZSIsImEiOiJjbWk1cG15bHIwN2VqMmtzNm5iZ205MGgxIn0.I5ENpd48hAl22XgYzMpwUQ';

interface CampusMapProps {
  selectedBuildingType?: Building['type'] | 'all';
  searchQuery?: string;
  onBuildingSelect?: (building: Building | null) => void;
  selectedBuilding?: Building | null;
  displayedBuilding?: Building | null;
}

export const CampusMap: React.FC<CampusMapProps> = ({
  selectedBuildingType = 'all',
  searchQuery = '',
  onBuildingSelect,
  selectedBuilding: propSelectedBuilding,
  displayedBuilding
}) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const markers = useRef<mapboxgl.Marker[]>([]);
  const directionsControl = useRef<any>(null);
  const userMarker = useRef<mapboxgl.Marker | null>(null);
  const watchId = useRef<number | null>(null);
  const currentRoute = useRef<any>(null);
  const currentStepIndex = useRef<number>(0);
  const lastInstruction = useRef<string>('');
  const lastDistanceAnnouncement = useRef<number>(0);
  const hasArrived = useRef<boolean>(false);
  const isNavigating = useRef<boolean>(false);
  const originSet = useRef<boolean>(false);
  const lastKnownLocation = useRef<[number, number] | null>(null);
  const traveledPath = useRef<[number, number][]>([]);
  const [selectedBuilding, setSelectedBuilding] = useState<Building | null>(null);
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [mapboxToken, setMapboxToken] = useState<string>(MAPBOX_TOKEN);
  const [isTokenModalOpen, setIsTokenModalOpen] = useState(false);
  const [hasDestination, setHasDestination] = useState(false);
  const [isRouteReady, setIsRouteReady] = useState(false);
  const [buildings, setBuildings] = useState<Building[]>([]);
  const [showBuildingInfo, setShowBuildingInfo] = useState(true);
  const { speak, toggle: toggleVoice, isEnabled: voiceEnabled } = useTextToSpeech();

  // Fetch filtered buildings when props change
  useEffect(() => {
    const fetchBuildings = async () => {
      try {
        const filtered = await getFilteredBuildings(selectedBuildingType, searchQuery);
        setBuildings(filtered);
      } catch (error) {
        console.error('Error fetching buildings:', error);
        setBuildings([]); // fallback to empty array
      }
    };
    fetchBuildings();
  }, [selectedBuildingType, searchQuery]);

  // Sync selectedBuilding with prop
  useEffect(() => {
    setSelectedBuilding(propSelectedBuilding || null);
  }, [propSelectedBuilding]);

  // Speak when selected building changes (from search or marker click)
  useEffect(() => {
    if (propSelectedBuilding && propSelectedBuilding !== selectedBuilding) {
      // Announce building selection when building is selected from search
      speak(`Selected ${propSelectedBuilding.name}. ${propSelectedBuilding.description}`);
      
      // Fly to building
      map.current?.flyTo({
        center: propSelectedBuilding.coordinates,
        zoom: 18,
        pitch: 60,
        duration: 2000
      });
    }
  }, [propSelectedBuilding, selectedBuilding, speak]);

  // Clear displayed building when search query changes
  useEffect(() => {
    if (!searchQuery || !searchQuery.trim()) {
      setSelectedBuilding(null);
      onBuildingSelect?.(null);
    }
  }, [searchQuery, onBuildingSelect]);

  // Initialize map when token is provided
  useEffect(() => {
    if (!mapContainer.current || !mapboxToken) return;

    mapboxgl.accessToken = mapboxToken;

    try {
      map.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: 'mapbox://styles/sihle-mathole/cmgao4hq200ck01r0cskd2szr',
        center: CAMPUS_CENTER,
        zoom: 16,
        pitch: 45,
        bearing: -17.6,
        antialias: true
      });

      // Add navigation controls
      const navControl = new mapboxgl.NavigationControl({
        visualizePitch: true,
      });
      map.current.addControl(navControl, 'top-right');

      // Add geolocate control
      const geolocateControl = new mapboxgl.GeolocateControl({
        positionOptions: {
          enableHighAccuracy: true
        },
        trackUserLocation: true,
        showUserHeading: true
      });

      map.current.addControl(geolocateControl, 'top-right');

      // Position navigation controls (zoom in/out buttons and geolocate)
      setTimeout(() => {
        // Position navigation control (zoom and compass)
        const navEl = document.querySelector('.mapboxgl-ctrl:not(.mapboxgl-ctrl-directions):not(.mapboxgl-ctrl-geolocate)');
        if (navEl) {
          (navEl as HTMLElement).style.position = 'absolute';
          (navEl as HTMLElement).style.top = '50px';
          (navEl as HTMLElement).style.right = '10px';
          (navEl as HTMLElement).style.zIndex = '10000';
        }

        // Position geolocate control (location button)
        const geoEl = document.querySelector('.mapboxgl-ctrl-geolocate');
        if (geoEl) {
          (geoEl as HTMLElement).style.position = 'absolute';
          (geoEl as HTMLElement).style.top = '50px';
          (geoEl as HTMLElement).style.right = '10px';
          (geoEl as HTMLElement).style.zIndex = '10000';
        }
      }, 1000);

      // Start continuous location tracking
      startLocationTracking();
      
      // Also trigger geolocate control for the blue dot on map
      setTimeout(() => {
        geolocateControl.trigger();
      }, 1000);

      // Add Mapbox Directions control with South Africa-only constraints
      const directions = new MapboxDirections({
        accessToken: mapboxgl.accessToken,
        profile: 'mapbox/walking',
        unit: 'metric',
        geometries: 'geojson',
        alternatives: true,
        controls: {
          inputs: true,
          instructions: false,
          profileSwitcher: false
        },
          geocoder: {
            countries: 'za',
            types: 'address,poi,place,locality,neighborhood',
            language: 'en',
            limit: 5
          }
      });

      directionsControl.current = directions;
      map.current.addControl(directions, 'top-left');

      // Adjust directions control position to top-left corner, below search bar
      setTimeout(() => {
        const directionsEl = document.querySelector('.mapboxgl-ctrl-directions');
        if (directionsEl) {
          (directionsEl as HTMLElement).style.position = 'absolute';
          (directionsEl as HTMLElement).style.top = '140px'; // (position the directions api)Position below search bar and filter (accounting for search bar height + filter + margins)
          (directionsEl as HTMLElement).style.left = '5px'; // Align with search bar left position (left-4 = 16px)
          (directionsEl as HTMLElement).style.zIndex = '10000'; // Very high z-index to ensure it appears above all overlay elements
        }
      }, 1000); // Longer timeout to ensure all elements are fully rendered

      // Listen for route changes
      directions.on('route', (e: any) => {
        if (e.route && e.route.length > 0) {
          currentRoute.current = e.route[0];
          currentStepIndex.current = 0;
          hasArrived.current = false;
          setIsRouteReady(true);
          
          console.log('Route received:', currentRoute.current);
          
          // Announce route summary
          const route = e.route[0];
          const distanceKm = (route.distance / 1000).toFixed(1);
          const durationMin = Math.round(route.duration / 60);
          speak(`Route found. Distance: ${distanceKm} kilometers. Estimated time: ${durationMin} minutes.`);
        }
      });

      // Listen for route clear
      directions.on('clear', () => {
        currentRoute.current = null;
        currentStepIndex.current = 0;
        hasArrived.current = false;
        isNavigating.current = false;
        lastInstruction.current = '';
        setHasDestination(false);
        setIsRouteReady(false);
        originSet.current = false;
        traveledPath.current = [];
        removeProgressLayers();
      });
      
      // Listen for destination changes
      directions.on('destination', (e: any) => {
        if (e.feature) {
          setHasDestination(true);
        }
      });

      setTimeout(() => {
        const cyclingBtn = document.querySelector('.mapbox-directions-profile-cycling');
        const trafficBtn = document.querySelector('.mapbox-directions-profile-traffic');
        cyclingBtn?.remove();
        trafficBtn?.remove();
      }, 500);

      // Add 3D buildings layer when style loads (only if composite source exists)
      map.current.on('style.load', () => {
        if (!map.current) return;
        
        // Check if the style has a composite source (default Mapbox styles have this)
        const sources = map.current.getStyle().sources;
        if (sources['composite']) {
          const layers = map.current.getStyle().layers;
          const labelLayerId = layers.find(
            (layer) => layer.type === 'symbol' && layer.layout?.['text-field']
          )?.id;

          // Add 3D buildings layer
          if (!map.current.getLayer('add-3d-buildings')) {
            map.current.addLayer(
              {
                id: 'add-3d-buildings',
                source: 'composite',
                'source-layer': 'building',
                filter: ['==', 'extrude', 'true'],
                type: 'fill-extrusion',
                minzoom: 15,
                paint: {
                  'fill-extrusion-color': '#aaa',
                  'fill-extrusion-height': [
                    'interpolate',
                    ['linear'],
                    ['zoom'],
                    15,
                    0,
                    15.05,
                    ['get', 'height']
                  ],
                  'fill-extrusion-base': [
                    'interpolate',
                    ['linear'],
                    ['zoom'],
                    15,
                    0,
                    15.05,
                    ['get', 'min_height']
                  ],
                  'fill-extrusion-opacity': 0.6
                }
              },
              labelLayerId
            );
          }
        }
      });

    } catch (error) {
      console.error('Error initializing map:', error);
    }

    return () => {
      stopLocationTracking();
      map.current?.remove();
    };
  }, [mapboxToken]);

  // Update markers when buildings or selectedBuilding change
  useEffect(() => {
    if (!map.current) return;

    // Clear existing markers
    markers.current.forEach(marker => marker.remove());
    markers.current = [];

    // Determine which buildings to show markers for
    // Only show markers when a building is explicitly selected, not during typing
    let buildingsToShow = [];
    if (displayedBuilding) {
      buildingsToShow = [displayedBuilding];
    } else if (propSelectedBuilding) {
      buildingsToShow = [propSelectedBuilding];
    }

    // Add markers for buildingsToShow
    buildingsToShow.forEach(building => {
      const markerElement = document.createElement('div');
      markerElement.className = `building-marker building-marker-${building.type}`;
      markerElement.innerHTML = `
        <div class="marker-pin">
          <div class="marker-icon">${getTypeIcon(building.type)}</div>
        </div>
        <div class="marker-label">${building.name}</div>
      `;

      const marker = new mapboxgl.Marker(markerElement)
        .setLngLat(building.coordinates)
        .addTo(map.current!);

      // Add click handler
      markerElement.addEventListener('click', () => {
        setSelectedBuilding(building);
        onBuildingSelect?.(building);

        // Fly to building
        map.current?.flyTo({
          center: building.coordinates,
          zoom: 18,
          pitch: 60,
          duration: 2000
        });
      });

      markers.current.push(marker);
    });
  }, [buildings, propSelectedBuilding, displayedBuilding, searchQuery, onBuildingSelect]);

  // Start continuous location tracking
  const startLocationTracking = () => {
    if (!navigator.geolocation) {
      console.warn('Geolocation not supported');
      return;
    }

    watchId.current = navigator.geolocation.watchPosition(
      (position) => {
        const newLocation: [number, number] = [
          position.coords.longitude,
          position.coords.latitude
        ];
        
        // Only update if user has moved more than 5 meters (prevents GPS drift)
        if (lastKnownLocation.current) {
          const distanceMoved = calculateDistance(lastKnownLocation.current, newLocation);
          if (distanceMoved < 5) {
            return; // Ignore small movements (GPS drift)
          }
        }
        
        lastKnownLocation.current = newLocation;
        setUserLocation(newLocation);
        updateUserMarker(newLocation);
        
        // Auto-set origin if not set
        if (directionsControl.current && !originSet.current) {
          directionsControl.current.setOrigin(newLocation);
          originSet.current = true;
        }
        
        // Check if user is navigating
        if (isNavigating.current && currentRoute.current) {
          // Only add to traveled path if moved more than 10 meters from last point
          if (traveledPath.current.length > 0) {
            const lastPoint = traveledPath.current[traveledPath.current.length - 1];
            const distanceFromLastPoint = calculateDistance(lastPoint, newLocation);
            
            // Require 10 meters of movement before adding a new point to traveled path
            if (distanceFromLastPoint >= 10) {
              traveledPath.current.push(newLocation);
            }
          } else {
            traveledPath.current.push(newLocation);
          }
          
          updateProgressVisualization(newLocation);
          checkNavigationProgress(newLocation);
          checkRouteDeviation(newLocation);
          checkArrival(newLocation);
          updateCameraToFollowUser(newLocation);
        }
      },
      (error) => {
        console.error('Location tracking error:', error);
      },
      {
        enableHighAccuracy: true,
        maximumAge: 0,
        timeout: 5000
      }
    );
  };

  const stopLocationTracking = () => {
    if (watchId.current !== null) {
      navigator.geolocation.clearWatch(watchId.current);
      watchId.current = null;
    }
  };

  // Hide default Mapbox Directions route layers (but keep A and B markers)
  const hideDefaultDirectionsRoute = () => {
    if (!map.current) return;
    
    // Wait for layers to be added, then hide only the route lines
    setTimeout(() => {
      const routeLineLayers = [
        'directions-route-line',
        'directions-route-line-alt',
        'directions-route-line-casing',
      ];
      
      routeLineLayers.forEach(layerId => {
        if (map.current!.getLayer(layerId)) {
          map.current!.setLayoutProperty(layerId, 'visibility', 'none');
        }
      });
    }, 100);
  };

  // Show default Mapbox Directions route layers (but keep A and B markers)
  const showDefaultDirectionsRoute = () => {
    if (!map.current) return;
    
    const routeLineLayers = [
      'directions-route-line',
      'directions-route-line-alt',
      'directions-route-line-casing',
    ];
    
    routeLineLayers.forEach(layerId => {
      if (map.current!.getLayer(layerId)) {
        map.current!.setLayoutProperty(layerId, 'visibility', 'visible');
      }
    });
  };

  const updateUserMarker = (location: [number, number]) => {
    if (!map.current) return;

    if (userMarker.current) {
      userMarker.current.setLngLat(location);
    } else {
      const el = document.createElement('div');
      el.className = 'user-location-marker';
      el.style.width = '20px';
      el.style.height = '20px';
      el.style.backgroundColor = '#4285F4';
      el.style.border = '3px solid white';
      el.style.borderRadius = '50%';
      el.style.boxShadow = '0 0 10px rgba(66, 133, 244, 0.6)';

      userMarker.current = new mapboxgl.Marker(el)
        .setLngLat(location)
        .addTo(map.current);
    }
  };

  // Calculate distance between two coordinates in meters
  const calculateDistance = (coord1: [number, number], coord2: [number, number]) => {
    const R = 6371e3; // Earth radius in meters
    const φ1 = coord1[1] * Math.PI / 180;
    const φ2 = coord2[1] * Math.PI / 180;
    const Δφ = (coord2[1] - coord1[1]) * Math.PI / 180;
    const Δλ = (coord2[0] - coord1[0]) * Math.PI / 180;

    const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
              Math.cos(φ1) * Math.cos(φ2) *
              Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
  };

  // Check if user has deviated from route
  const checkRouteDeviation = (userLoc: [number, number]) => {
    if (!currentRoute.current || !currentRoute.current.geometry) return;

    const routeCoordinates = currentRoute.current.geometry.coordinates;
    let minDistance = Infinity;

    // Find minimum distance to route line
    for (let i = 0; i < routeCoordinates.length - 1; i++) {
      const distance = pointToLineDistance(
        userLoc,
        routeCoordinates[i],
        routeCoordinates[i + 1]
      );
      minDistance = Math.min(minDistance, distance);
    }

    // If user is more than 30 meters off route, trigger rerouting
    if (minDistance > 30) {
      triggerReroute(userLoc);
    }
  };

  // Calculate distance from point to line segment
  const pointToLineDistance = (
    point: [number, number],
    lineStart: [number, number],
    lineEnd: [number, number]
  ) => {
    const distToStart = calculateDistance(point, lineStart);
    const distToEnd = calculateDistance(point, lineEnd);
    const lineDist = calculateDistance(lineStart, lineEnd);

    if (lineDist === 0) return distToStart;

    const t = Math.max(0, Math.min(1,
      ((point[0] - lineStart[0]) * (lineEnd[0] - lineStart[0]) +
       (point[1] - lineStart[1]) * (lineEnd[1] - lineStart[1])) /
      (lineDist * lineDist)
    ));

    const projection: [number, number] = [
      lineStart[0] + t * (lineEnd[0] - lineStart[0]),
      lineStart[1] + t * (lineEnd[1] - lineStart[1])
    ];

    return calculateDistance(point, projection);
  };

  // Trigger automatic rerouting
  const triggerReroute = (userLoc: [number, number]) => {
    if (!directionsControl.current || !selectedBuilding) return;

    speak('You are off route. Recalculating route.');
    
    // Set new origin to current location
    directionsControl.current.setOrigin(userLoc);
    directionsControl.current.setDestination(selectedBuilding.coordinates);
  };

  // Check if user has arrived at destination
  const checkArrival = (userLoc: [number, number]) => {
    if (!selectedBuilding || hasArrived.current) return;

    const distanceToDestination = calculateDistance(
      userLoc,
      selectedBuilding.coordinates
    );

    // If within 15 meters of destination, announce arrival
    if (distanceToDestination < 15) {
      hasArrived.current = true;
      isNavigating.current = false;
      speak(`You have arrived at ${selectedBuilding.name}`);
    }
  };

  // Check navigation progress and announce next steps
  const checkNavigationProgress = (userLoc: [number, number]) => {
    if (!currentRoute.current || !currentRoute.current.legs) return;

    const legs = currentRoute.current.legs;
    if (legs.length === 0 || !legs[0].steps) return;

    const steps = legs[0].steps;
    if (steps.length === 0 || currentStepIndex.current >= steps.length) return;

    const currentStep = steps[currentStepIndex.current];
    const nextStep = steps[currentStepIndex.current + 1];

    if (!currentStep) return;

    // Calculate distance to destination
    if (selectedBuilding) {
      const distanceToDestination = calculateDistance(userLoc, selectedBuilding.coordinates);
      
      // Announce distance every 50 meters
      if (distanceToDestination > 50 && 
          (lastDistanceAnnouncement.current === 0 || 
           Math.abs(lastDistanceAnnouncement.current - distanceToDestination) >= 50)) {
        lastDistanceAnnouncement.current = distanceToDestination;
        
        if (distanceToDestination < 1000) {
          speak(`${Math.round(distanceToDestination)} meters to destination`);
        } else {
          speak(`${(distanceToDestination / 1000).toFixed(1)} kilometers to destination`);
        }
      }
    }

    // Check for next turn
    if (!nextStep) return;

    // Get the start location of the next step
    const nextStepStart = nextStep.maneuver?.location;
    if (!nextStepStart) return;

    const nextStepLocation: [number, number] = [nextStepStart[0], nextStepStart[1]];
    const distanceToNextStep = calculateDistance(userLoc, nextStepLocation);

    // Announce when 50 meters away from next turn
    if (distanceToNextStep < 50 && distanceToNextStep > 30) {
      const instruction = nextStep.maneuver?.instruction || '';
      if (instruction && instruction !== lastInstruction.current) {
        speak(`In 50 meters, ${instruction}`);
      }
    }

    // Announce when very close (15 meters) to next step
    if (distanceToNextStep < 15) {
      const nextInstruction = nextStep.maneuver?.instruction || '';
      
      if (nextInstruction && nextInstruction !== lastInstruction.current) {
        lastInstruction.current = nextInstruction;
        speak(nextInstruction);
        currentStepIndex.current++;
      }
    }
  };

  // Announce first turn instruction
  const announceNextInstruction = () => {
    if (!currentRoute.current || !currentRoute.current.legs) return;

    const legs = currentRoute.current.legs;
    if (legs.length === 0 || !legs[0].steps) return;

    const steps = legs[0].steps;
    if (steps.length === 0) return;

    // Get the current step instruction
    const currentStep = steps[currentStepIndex.current];
    const instruction = currentStep.maneuver?.instruction || '';

    if (instruction && instruction !== lastInstruction.current) {
      lastInstruction.current = instruction;
      speak(instruction);
    }
  };

  // Update camera to follow user's direction
  const updateCameraToFollowUser = (userLoc: [number, number]) => {
    if (!map.current) return;

    let bearing = map.current.getBearing();
    
    // Calculate bearing based on movement direction if we have previous location
    if (lastKnownLocation.current) {
      const distance = calculateDistance(lastKnownLocation.current, userLoc);
      // Only update bearing if user moved more than 5 meters (avoid jitter)
      if (distance > 5) {
        bearing = calculateBearing(lastKnownLocation.current, userLoc);
      }
    }

    // Smoothly update camera to follow user with higher pitch for better perspective
    map.current.easeTo({
      center: userLoc,
      bearing: bearing,
      pitch: 65,
      zoom: 19,
      duration: 1000,
      essential: true
    });
  };

  // Calculate bearing between two coordinates
  const calculateBearing = (start: [number, number], end: [number, number]) => {
    const startLat = start[1] * Math.PI / 180;
    const startLng = start[0] * Math.PI / 180;
    const endLat = end[1] * Math.PI / 180;
    const endLng = end[0] * Math.PI / 180;

    const dLng = endLng - startLng;

    const y = Math.sin(dLng) * Math.cos(endLat);
    const x = Math.cos(startLat) * Math.sin(endLat) -
              Math.sin(startLat) * Math.cos(endLat) * Math.cos(dLng);

    const bearing = Math.atan2(y, x) * 180 / Math.PI;

    return (bearing + 360) % 360; // Normalize to 0-360
  };

  const getTypeIcon = (type: Building['type']) => {
    const icons = {
      academic: '🏛️',
      residential: '🏠',
      administrative: '🏢',
      sports: '⚽',
      library: '📚'
    };
    return icons[type];
  };

  const handleTokenSubmit = (token: string) => {
    setMapboxToken(token);
    setIsTokenModalOpen(false);
  };

  const centerOnCampus = () => {
    map.current?.flyTo({
      center: CAMPUS_CENTER,
      zoom: 16,
      pitch: 45,
      bearing: -17.6,
      duration: 2000
    });
    setSelectedBuilding(null);
  };

  const handleStartTrip = () => {
    if (!selectedBuilding || !directionsControl.current) return;

    // Set destination to selected building
    directionsControl.current.setDestination(selectedBuilding.coordinates);

    // If user location is available, set it as origin
    if (userLocation && !originSet.current) {
      directionsControl.current.setOrigin(userLocation);
      originSet.current = true;
    }

    // Hide the building info box
    setSelectedBuilding(null);

    speak(`Starting navigation to ${selectedBuilding.name}`);
    
    // Wait for route to be calculated, then start navigation automatically
    setTimeout(() => {
      if (isRouteReady && userLocation) {
        handleStartNavigation();
      }
    }, 1500);
  };
  
  const handleStartNavigation = () => {
    if (!isRouteReady) {
      console.error('Route not ready');
      speak('Please wait for route to be calculated.');
      return;
    }
    
    if (!userLocation) {
      console.error('User location not available');
      speak('Waiting for your location. Please enable location services.');
      return;
    }
    
    if (!currentRoute.current) {
      console.error('No route available');
      speak('No route found. Please try again.');
      return;
    }
    
    console.log('Starting navigation with user location:', userLocation);
    console.log('Current route:', currentRoute.current);
    
    // Set navigation state FIRST
    isNavigating.current = true;
    currentStepIndex.current = 0;
    lastDistanceAnnouncement.current = 0;
    traveledPath.current = [userLocation];
    
    speak('Navigation started. Follow the directions.');
    
    // Hide default Mapbox Directions route immediately
    hideDefaultDirectionsRoute();
    
    // Force immediate visualization update
    setTimeout(() => {
      if (currentRoute.current && map.current) {
        console.log('Calling updateProgressVisualization...');
        updateProgressVisualization(userLocation);
      }
    }, 150);
    
    // Focus camera on user location immediately
    if (map.current && userLocation) {
      console.log('Flying camera to user location:', userLocation);
      map.current.flyTo({
        center: userLocation,
        zoom: 19,
        pitch: 65,
        bearing: map.current.getBearing(),
        duration: 1500,
        essential: true
      });
    }
    
    // Announce first instruction and initial distance after a short delay
    setTimeout(() => {
      announceNextInstruction();
      
      // Announce initial distance to destination
      if (selectedBuilding) {
        const initialDistance = calculateDistance(userLocation, selectedBuilding.coordinates);
        if (initialDistance < 1000) {
          speak(`Your destination is ${Math.round(initialDistance)} meters ahead`);
        } else {
          speak(`Your destination is ${(initialDistance / 1000).toFixed(1)} kilometers ahead`);
        }
        lastDistanceAnnouncement.current = initialDistance;
      }
    }, 2000);
  };

  const handleStopNavigation = () => {
    isNavigating.current = false;
    hasArrived.current = false;
    currentStepIndex.current = 0;
    lastInstruction.current = '';
    lastDistanceAnnouncement.current = 0;
    traveledPath.current = [];
    
    // Remove custom route layers
    removeProgressLayers();
    
    // Show default Mapbox route again
    showDefaultDirectionsRoute();
    
    // Reset camera to campus overview
    if (map.current) {
      map.current.flyTo({
        center: CAMPUS_CENTER,
        zoom: 16,
        pitch: 45,
        bearing: -17.6,
        duration: 2000,
        essential: true
      });
    }
    
    speak('Navigation stopped.');
  };

  // Decode polyline string to coordinates
  const decodePolyline = (encoded: string): [number, number][] => {
    const coordinates: [number, number][] = [];
    let index = 0;
    let lat = 0;
    let lng = 0;

    while (index < encoded.length) {
      let b;
      let shift = 0;
      let result = 0;
      do {
        b = encoded.charCodeAt(index++) - 63;
        result |= (b & 0x1f) << shift;
        shift += 5;
      } while (b >= 0x20);
      const dlat = ((result & 1) !== 0 ? ~(result >> 1) : (result >> 1));
      lat += dlat;

      shift = 0;
      result = 0;
      do {
        b = encoded.charCodeAt(index++) - 63;
        result |= (b & 0x1f) << shift;
        shift += 5;
      } while (b >= 0x20);
      const dlng = ((result & 1) !== 0 ? ~(result >> 1) : (result >> 1));
      lng += dlng;

      coordinates.push([lng / 1e5, lat / 1e5]);
    }

    return coordinates;
  };

  // Update progress visualization layers
  const updateProgressVisualization = (userLoc: [number, number]) => {
    console.log('=== START updateProgressVisualization ===');
    
    if (!map.current) {
      console.error('Map not available');
      return;
    }
    
    if (!currentRoute.current) {
      console.error('Current route not available');
      return;
    }
    
    // Make sure map is loaded before trying to add layers
    if (!map.current.isStyleLoaded()) {
      console.log('Map style not loaded yet, waiting...');
      setTimeout(() => updateProgressVisualization(userLoc), 100);
      return;
    }

    // Get coordinates from the route
    const route = currentRoute.current;
    let routeCoordinates: [number, number][] | undefined;

    // Check if geometry is an encoded polyline string or coordinates array
    if (route.geometry) {
      if (typeof route.geometry === 'string') {
        console.log('✅ Found encoded polyline, decoding...');
        routeCoordinates = decodePolyline(route.geometry);
      } else if (route.geometry.coordinates) {
        routeCoordinates = route.geometry.coordinates;
        console.log('✅ Found coordinates in route.geometry.coordinates');
      }
    } else if (route.coordinates) {
      routeCoordinates = route.coordinates;
      console.log('✅ Found coordinates in route.coordinates');
    } else if (route.legs && route.legs[0]) {
      // Try to get from legs
      const leg = route.legs[0];
      if (leg.geometry) {
        if (typeof leg.geometry === 'string') {
          console.log('✅ Found encoded polyline in legs, decoding...');
          routeCoordinates = decodePolyline(leg.geometry);
        } else if (leg.geometry.coordinates) {
          routeCoordinates = leg.geometry.coordinates;
          console.log('✅ Found coordinates in route.legs[0].geometry.coordinates');
        }
      }
    }

    if (!routeCoordinates || !Array.isArray(routeCoordinates) || routeCoordinates.length === 0) {
      console.error('❌ Could not get valid coordinates');
      return;
    }
    
    console.log(`✅ Route has ${routeCoordinates.length} coordinate points`);
    console.log('First point:', routeCoordinates[0]);
    console.log('Last point:', routeCoordinates[routeCoordinates.length - 1]);
    
    // Find closest point on route to user
    let closestIndex = 0;
    let minDistance = Infinity;
    
    routeCoordinates.forEach((coord: [number, number], index: number) => {
      const distance = calculateDistance(userLoc, coord);
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = index;
      }
    });

    console.log(`Closest point: index ${closestIndex}, distance ${minDistance.toFixed(2)}m`);

    // Create remaining route starting from user's current location
    const remainingRoute = [userLoc, ...routeCoordinates.slice(closestIndex + 1)];
    console.log(`Remaining route: ${remainingRoute.length} points`);

    if (remainingRoute.length < 2) {
      console.warn('⚠️ Not enough points for line');
      return;
    }

    // Update or create remaining route layer
    const remainingRouteData = {
      type: 'Feature' as const,
      properties: {},
      geometry: {
        type: 'LineString' as const,
        coordinates: remainingRoute
      }
    };

    try {
      if (map.current.getSource('remaining-route')) {
        console.log('Updating existing remaining-route');
        (map.current.getSource('remaining-route') as mapboxgl.GeoJSONSource).setData(remainingRouteData);
      } else {
        console.log('Creating new remaining-route');
        map.current.addSource('remaining-route', {
          type: 'geojson',
          data: remainingRouteData
        });

        map.current.addLayer({
          id: 'remaining-route-line',
          type: 'line',
          source: 'remaining-route',
          layout: {
            'line-join': 'round',
            'line-cap': 'round'
          },
          paint: {
            'line-color': '#1E90FF',
            'line-width': 10,
            'line-opacity': 1
          }
        });
        console.log('✅ Remaining route layer created!');
      }
    } catch (error) {
      console.error('❌ Error with remaining route:', error);
    }

    // Update traveled path
    if (traveledPath.current.length > 1) {
      const traveledRouteData = {
        type: 'Feature' as const,
        properties: {},
        geometry: {
          type: 'LineString' as const,
          coordinates: traveledPath.current
        }
      };

      try {
        if (map.current.getSource('traveled-route')) {
          (map.current.getSource('traveled-route') as mapboxgl.GeoJSONSource).setData(traveledRouteData);
        } else {
          map.current.addSource('traveled-route', {
            type: 'geojson',
            data: traveledRouteData
          });

          map.current.addLayer({
            id: 'traveled-route-line',
            type: 'line',
            source: 'traveled-route',
            layout: {
              'line-join': 'round',
              'line-cap': 'round'
            },
            paint: {
              'line-color': '#32CD32',
              'line-width': 10,
              'line-opacity': 1
            }
          }, 'remaining-route-line');
          console.log('✅ Traveled route layer created!');
        }
      } catch (error) {
        console.error('❌ Error with traveled route:', error);
      }
    }
    
    console.log('=== END updateProgressVisualization ===');
  };

  // Remove progress layers
  const removeProgressLayers = () => {
    if (!map.current) return;
    
    if (map.current.getLayer('remaining-route-line')) {
      map.current.removeLayer('remaining-route-line');
    }
    if (map.current.getSource('remaining-route')) {
      map.current.removeSource('remaining-route');
    }
    if (map.current.getLayer('traveled-route-line')) {
      map.current.removeLayer('traveled-route-line');
    }
    if (map.current.getSource('traveled-route')) {
      map.current.removeSource('traveled-route');
    }
  };

  if (isTokenModalOpen) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="max-w-md w-full mx-4">
          <div className="bg-card rounded-lg shadow-lg p-6 border">
            <h2 className="text-2xl font-bold text-foreground mb-4">Setup Mapbox Token</h2>
            <p className="text-muted-foreground mb-6">
              To use this map application, you need to provide your Mapbox public token. 
              Get one free at <a href="https://mapbox.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">mapbox.com</a>
            </p>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const token = formData.get('token') as string;
              if (token.trim()) {
                handleTokenSubmit(token.trim());
              }
            }}>
              <input
                type="text"
                name="token"
                placeholder="pk.eyJ1IjoieW91cnVzZXJuYW1lIi..."
                className="w-full px-4 py-3 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring mb-4"
                required
              />
              <button
                type="submit"
                className="w-full bg-gradient-primary text-primary-foreground py-3 rounded-md font-medium hover:opacity-90 transition-opacity"
              >
                Initialize Map
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      <div ref={mapContainer} className="absolute inset-0" />
      
      <MapControls
        onCenterCampus={centerOnCampus}
        selectedBuilding={selectedBuilding}
        userLocation={userLocation}
        onStartTrip={handleStartTrip}
        onStartNavigation={handleStartNavigation}
        onStopNavigation={handleStopNavigation}
        isRouteReady={isRouteReady}
        isNavigating={isNavigating.current}
        voiceEnabled={voiceEnabled}
        onToggleVoice={toggleVoice}
        isBuildingInfoOpen={selectedBuilding !== null}
      />
      
      {selectedBuilding && (
        <BuildingInfo
          building={selectedBuilding}
          onClose={() => {
            setSelectedBuilding(null);
            onBuildingSelect?.(null);
          }}
          userLocation={userLocation}
          onStartTrip={handleStartTrip}
        />
      )}
      
    </div>
  );
};

export default CampusMap;