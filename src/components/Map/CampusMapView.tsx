import React, { useState, useEffect, useRef } from 'react';
import { campusBuildings, CAMPUS_CENTER, Building } from '../../data/campusBuildings';
import { BuildingInfo } from './BuildingInfo';
import { MapControls } from './MapControls';
import { CampusMap } from './CampusMap';

interface CampusMapViewProps {
  selectedBuildingType?: Building['type'] | 'all';
  searchQuery?: string;
  onBuildingSelect?: (building: Building | null) => void;
}

export const CampusMapView: React.FC<CampusMapViewProps> = ({
  selectedBuildingType = 'all',
  searchQuery = '',
  onBuildingSelect
}) => {
  const [selectedBuilding, setSelectedBuilding] = useState<Building | null>(null);
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const mapRef = useRef<any>(null);
  const [viewState, setViewState] = useState({
    longitude: CAMPUS_CENTER[0],
    latitude: CAMPUS_CENTER[1],
    zoom: 15.5
  });

  // Filter buildings based on type and search query
  const filteredBuildings = campusBuildings.filter(building => {
    const matchesType = selectedBuildingType === 'all' || building.type === selectedBuildingType;
    const matchesSearch = !searchQuery || 
      building.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      building.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  // Get user location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { longitude, latitude } = position.coords;
          setUserLocation([longitude, latitude]);
        },
        (error) => {
          console.log('Location error:', error);
        },
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
      );
    }
  }, []);

  const handleBuildingPress = (building: Building) => {
    setSelectedBuilding(building);
    onBuildingSelect?.(building);
    
    // Fly to building
    setViewState({
      longitude: building.coordinates[0],
      latitude: building.coordinates[1],
      zoom: 17
    });
  };

  const centerOnCampus = () => {
    setSelectedBuilding(null);
    onBuildingSelect?.(null);
    setViewState({
      longitude: CAMPUS_CENTER[0],
      latitude: CAMPUS_CENTER[1],
      zoom: 15.5
    });
  };

  const getMarkerColor = (type: Building['type']): string => {
    const typeColors = {
      academic: '#3b82f6',
      residential: '#10b981',
      administrative: '#f59e0b',
      sports: '#ef4444',
      library: '#8b5cf6',
    };
    return typeColors[type] || '#6366f1';
  };

  return (
    <CampusMap
      selectedBuildingType={selectedBuildingType}
      searchQuery={searchQuery}
      onBuildingSelect={onBuildingSelect}
    />
  );
};
