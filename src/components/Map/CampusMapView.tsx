import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, Alert, Linking } from 'react-native';
import MapboxGL from '@rnmapbox/maps';
import Geolocation from 'react-native-geolocation-service';
import { campusBuildings, CAMPUS_CENTER, Building } from '../../data/campusBuildings';
import { colors } from '../../styles/colors';
import { BuildingInfo } from './BuildingInfo';
import { MapControls } from './MapControls';

// Set Mapbox token
MapboxGL.setAccessToken('pk.eyJ1Ijoic2lobGUtbWF0aG9sZSIsImEiOiJjbWViODZ2aWIxMzY2MmxxdjY0d3BuaW4zIn0.SQKM-kgsUOBB6tSy2t0Ovg');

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
    Geolocation.getCurrentPosition(
      (position) => {
        const { longitude, latitude } = position.coords;
        setUserLocation([longitude, latitude]);
      },
      (error) => {
        console.log('Location error:', error);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
    );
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
      academic: colors.academic,
      residential: colors.residential,
      administrative: colors.administrative,
      sports: colors.sports,
      library: colors.library,
    };
    return typeColors[type] || colors.primary;
  };

  const openDirections = (building: Building) => {
    const url = `https://maps.google.com/maps?daddr=${building.coordinates[1]},${building.coordinates[0]}`;
    Linking.openURL(url);
  };

  return (
    <View style={styles.container}>
      <MapboxGL.MapView
        ref={mapRef}
        style={styles.map}
        styleURL={MapboxGL.StyleURL.Satellite}
        pitchEnabled={true}
        rotateEnabled={true}
      >
        <MapboxGL.Camera
          ref={cameraRef}
          centerCoordinate={CAMPUS_CENTER}
          zoomLevel={15.5}
          pitch={45}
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
            <View style={[
              styles.buildingMarker,
              { backgroundColor: getMarkerColor(building.type) }
            ]}>
              <View style={styles.markerInner} />
            </View>
          </MapboxGL.PointAnnotation>
        ))}
      </MapboxGL.MapView>

      {/* Controls */}
      <MapControls
        onCenterCampus={centerOnCampus}
        selectedBuilding={selectedBuilding}
        userLocation={userLocation}
      />

      {/* Building info modal */}
      {selectedBuilding && (
        <BuildingInfo
          building={selectedBuilding}
          userLocation={userLocation}
          onClose={() => {
            setSelectedBuilding(null);
            onBuildingSelect?.(null);
          }}
          onDirections={() => openDirections(selectedBuilding)}
        />
      )}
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
  buildingMarker: {
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: colors.background,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  markerInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.background,
  },
  userLocationMarker: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.primary,
    borderWidth: 3,
    borderColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  userLocationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.background,
  },
});