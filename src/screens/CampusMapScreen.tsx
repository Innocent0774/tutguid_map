import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Header } from '../components/Layout/Header';
import { CampusMapView } from '../components/Map/CampusMapView';
import { SearchBar } from '../components/Search/SearchBar';
import { BuildingFilter } from '../components/Search/BuildingFilter';
import { type Building } from '../data/campusBuildings';

const CampusMapScreen: React.FC = () => {
  const [selectedBuildingType, setSelectedBuildingType] = useState<Building['type'] | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBuilding, setSelectedBuilding] = useState<Building | null>(null);

  const handleBuildingSelect = (building: Building | null) => {
    setSelectedBuilding(building);
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header />
      
      {/* Search and Filter Controls */}
      <View style={styles.controlsContainer}>
        <SearchBar
          onBuildingSelect={handleBuildingSelect}
          onSearchChange={handleSearchChange}
        />
        
        <BuildingFilter
          selectedType={selectedBuildingType}
          onTypeChange={setSelectedBuildingType}
        />
      </View>

      {/* Map Container */}
      <View style={styles.mapContainer}>
        <CampusMapView
          selectedBuildingType={selectedBuildingType}
          searchQuery={searchQuery}
          onBuildingSelect={handleBuildingSelect}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  controlsContainer: {
    padding: 16,
    backgroundColor: '#f8f9fa',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  mapContainer: {
    flex: 1,
    margin: 16,
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
});

export default CampusMapScreen;