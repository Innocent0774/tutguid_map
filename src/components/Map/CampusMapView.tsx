import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  Alert,
} from 'react-native';
import MapboxGL from '@react-native-mapbox-gl/maps';
import Geolocation from 'react-native-geolocation-service';
import { campusBuildings, CAMPUS_CENTER, Building } from '../../data/campusBuildings';
import { BuildingInfo } from './BuildingInfo';
import { MapControls } from './MapControls';

// Set your Mapbox access token
MapboxGL.setAccessToken('your_mapbox_token_here');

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
  const mapRef = useRef<MapboxGL.MapView>(null);
  const cameraRef = useRef<MapboxGL.Camera>(null);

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
    const getCurrentLocation = () => {
      Geolocation.getCurrentPosition(
        (position) => {
          const { longitude, latitude } = position.coords;
          setUserLocation([longitude, latitude]);
        },
        (error) => {
          console.log('Location error:', error);
          Alert.alert(
            'Location Error',
            'Unable to get your current location. Please enable location services.'
          );
        },
        { 
          enableHighAccuracy: true, 
          timeout: 15000, 
          maximumAge: 10000 
        }
      );
    };

    getCurrentLocation();
  }, []);

  const handleBuildingPress = (building: Building) => {
    setSelectedBuilding(building);
    onBuildingSelect?.(building);
    
    // Fly to building
    cameraRef.current?.setCamera({
      centerCoordinate: building.coordinates,
      zoomLevel: 17,
      animationDuration: 1000,
    });
  };

  const centerOnCampus = () => {
    setSelectedBuilding(null);
    onBuildingSelect?.(null);
    cameraRef.current?.setCamera({
      centerCoordinate: CAMPUS_CENTER,
      zoomLevel: 15.5,
      animationDuration: 1000,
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
    <View style={styles.container}>
      <MapboxGL.MapView
        ref={mapRef}
        style={styles.map}
        styleURL={MapboxGL.StyleURL.Light}
        zoomEnabled={true}
        scrollEnabled={true}
        pitchEnabled={true}
        rotateEnabled={true}
      >
        <MapboxGL.Camera
          ref={cameraRef}
          zoomLevel={15.5}
          centerCoordinate={CAMPUS_CENTER}
        />

        {/* User location marker */}
        {userLocation && (
          <MapboxGL.PointAnnotation
            id="user-location"
            coordinate={userLocation}
          >
            <View style={styles.userLocationMarker}>
              <View style={styles.userLocationDot} />
            </View>
          </MapboxGL.PointAnnotation>
        )}

        {/* Building markers */}
        {filteredBuildings.map((building) => (
          <MapboxGL.PointAnnotation
            key={building.id}
            id={building.id}
            coordinate={building.coordinates}
            onSelected={() => handleBuildingPress(building)}
          >
            <View 
              style={[
                styles.buildingMarker, 
                { backgroundColor: getMarkerColor(building.type) }
              ]}
            >
              <View style={styles.markerDot} />
            </View>
          </MapboxGL.PointAnnotation>
        ))}
      </MapboxGL.MapView>

      {/* Building Info Panel */}
      {selectedBuilding && (
        <BuildingInfo
          building={selectedBuilding}
          userLocation={userLocation}
          onClose={() => {
            setSelectedBuilding(null);
            onBuildingSelect?.(null);
          }}
        />
      )}

      {/* Map Controls */}
      <MapControls
        onCenterCampus={centerOnCampus}
        selectedBuilding={selectedBuilding}
        userLocation={userLocation}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  userLocationMarker: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#3b82f6',
    borderWidth: 3,
    borderColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userLocationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ffffff',
  },
  buildingMarker: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 3,
    borderColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  markerDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#ffffff',
  },
});