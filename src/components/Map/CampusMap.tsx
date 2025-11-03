import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import MapboxDirections from '@mapbox/mapbox-gl-directions/dist/mapbox-gl-directions';
import '@mapbox/mapbox-gl-directions/dist/mapbox-gl-directions.css';
import { campusBuildings, CAMPUS_CENTER, type Building } from '@/data/campusBuildings';
import { BuildingInfo } from './BuildingInfo';
import { MapControls } from './MapControls';
import { LocationMarker } from './LocationMarker';
import { useTextToSpeech } from '@/hooks/useTextToSpeech';

// Mapbox token
const MAPBOX_TOKEN = 'pk.eyJ1Ijoic2lobGUtbWF0aG9sZSIsImEiOiJjbWViODZ2aWIxMzY2MmxxdjY0d3BuaW4zIn0.SQKM-kgsUOBB6tSy2t0Ovg';

interface CampusMapProps {
  selectedBuildingType?: Building['type'] | 'all';
  searchQuery?: string;
  onBuildingSelect?: (building: Building | null) => void;
}

export const CampusMap: React.FC<CampusMapProps> = ({
  selectedBuildingType = 'all',
  searchQuery = '',
  onBuildingSelect
}) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const markers = useRef<mapboxgl.Marker[]>([]);
  const directionsControl = useRef<any>(null);
  const [selectedBuilding, setSelectedBuilding] = useState<Building | null>(null);
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [mapboxToken, setMapboxToken] = useState<string>(MAPBOX_TOKEN);
  const [isTokenModalOpen, setIsTokenModalOpen] = useState(false);
  const { speak, toggle: toggleVoice, isEnabled: voiceEnabled } = useTextToSpeech();

  // Filter buildings based on type and search query
  const filteredBuildings = campusBuildings.filter(building => {
    const matchesType = selectedBuildingType === 'all' || building.type === selectedBuildingType;
    const matchesSearch = !searchQuery || 
      building.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      building.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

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
      map.current.addControl(
        new mapboxgl.NavigationControl({
          visualizePitch: true,
        }),
        'top-right'
      );

      // Add geolocate control
      const geolocateControl = new mapboxgl.GeolocateControl({
        positionOptions: {
          enableHighAccuracy: true
        },
        trackUserLocation: true,
        showUserHeading: true
      });

      map.current.addControl(geolocateControl, 'top-right');

      // Listen for user location updates
      geolocateControl.on('geolocate', (e: any) => {
        setUserLocation([e.coords.longitude, e.coords.latitude]);
      });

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
          profileSwitcher: true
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

      setTimeout(() => {
        const cyclingBtn = document.querySelector('.mapbox-directions-profile-cycling');
        const trafficBtn = document.querySelector('.mapbox-directions-profile-traffic');
        cyclingBtn?.remove();
        trafficBtn?.remove();
      }, 500);


      // Add 3D buildings layer when style loads
      map.current.on('style.load', () => {
        const layers = map.current!.getStyle().layers;
        const labelLayerId = layers.find(
          (layer) => layer.type === 'symbol' && layer.layout?.['text-field']
        )?.id;

        // Add 3D buildings layer
        if (!map.current!.getLayer('add-3d-buildings')) {
          map.current!.addLayer(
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
      });

    } catch (error) {
      console.error('Error initializing map:', error);
    }

    return () => {
      map.current?.remove();
    };
  }, [mapboxToken]);

  // Update markers when filtered buildings change
  useEffect(() => {
    if (!map.current) return;

    // Clear existing markers
    markers.current.forEach(marker => marker.remove());
    markers.current = [];

    // Only show markers when there's a search query
    if (!searchQuery) return;

    // Add markers for filtered buildings
    filteredBuildings.forEach(building => {
      const markerElement = document.createElement('div');
      markerElement.className = `building-marker building-marker-${building.type}`;
      markerElement.innerHTML = `
        <div class="marker-pin">
          <div class="marker-icon">${getTypeIcon(building.type)}</div>
        </div>
        ${searchQuery ? `<div class="marker-label">${building.name}</div>` : ''}
      `;

      const marker = new mapboxgl.Marker(markerElement)
        .setLngLat(building.coordinates)
        .addTo(map.current!);

      // Add click handler
      markerElement.addEventListener('click', () => {
        setSelectedBuilding(building);
        onBuildingSelect?.(building);
        
        // Announce building selection
        speak(`Selected ${building.name}. ${building.description}`);
        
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
  }, [filteredBuildings, onBuildingSelect]);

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
    if (userLocation) {
      directionsControl.current.setOrigin(userLocation);
      speak(`Starting navigation to ${selectedBuilding.name}`);
    } else {
      speak(`Calculating route to ${selectedBuilding.name}`);
    }

    // Show the directions control on mobile if it's not already visible
    const isMobile = window.innerWidth < 768;
    if (isMobile && map.current) {
      if (!map.current.hasControl(directionsControl.current)) {
        map.current.addControl(directionsControl.current, 'top-left');
      }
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
        voiceEnabled={voiceEnabled}
        onToggleVoice={toggleVoice}
      />
      
      {selectedBuilding && (
        <BuildingInfo
          building={selectedBuilding}
          onClose={() => {
            setSelectedBuilding(null);
            onBuildingSelect?.(null);
          }}
          userLocation={userLocation}
        />
      )}
      
    </div>
  );
};

export default CampusMap;