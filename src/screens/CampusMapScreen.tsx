import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Header } from '../components/Layout/Header';
import { CampusMapView } from '../components/Map/CampusMapView';
import { SearchBar } from '../components/Search/SearchBar';
import { BuildingFilter } from '../components/Search/BuildingFilter';
import { Building } from '../data/campusBuildings';
import { colors } from '../styles/colors';

const CampusMapScreen: React.FC = () => {
  const [selectedBuildingType, setSelectedBuildingType] = useState<Building['type'] | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const handleBuildingSelect = (building: Building | null) => {
    // Handle building selection if needed
    console.log('Selected building:', building?.name || 'None');
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={colors.card} barStyle="dark-content" />
      
      <Header />
      
      {/* Search and Filter Controls */}
      <View style={styles.controlsContainer}>
        <View style={styles.searchContainer}>
          <SearchBar
            onBuildingSelect={handleBuildingSelect}
            onSearchChange={handleSearchChange}
          />
        </View>
        
        <View style={styles.filterContainer}>
          <BuildingFilter
            selectedType={selectedBuildingType}
            onTypeChange={setSelectedBuildingType}
          />
        </View>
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
    backgroundColor: colors.background,
  },
  controlsContainer: {
    backgroundColor: colors.card,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3.84,
    elevation: 2,
  },
  searchContainer: {
    marginBottom: 12,
  },
  filterContainer: {
    // Filter styles handled in component
  },
  mapContainer: {
    flex: 1,
  },
});

export default CampusMapScreen;