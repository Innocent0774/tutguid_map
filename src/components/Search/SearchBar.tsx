import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { searchBuildings, Building } from '../../data/campusBuildings';

interface SearchBarProps {
  onBuildingSelect: (building: Building) => void;
  onSearchChange: (query: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onBuildingSelect,
  onSearchChange,
}) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Building[]>([]);
  const [showResults, setShowResults] = useState(false);

  const handleSearch = (searchQuery: string) => {
    setQuery(searchQuery);
    onSearchChange(searchQuery);
    
    if (searchQuery.trim()) {
      const searchResults = searchBuildings(searchQuery);
      setResults(searchResults);
      setShowResults(true);
    } else {
      setResults([]);
      setShowResults(false);
    }
  };

  const handleBuildingSelect = (building: Building) => {
    setQuery(building.name);
    setShowResults(false);
    onBuildingSelect(building);
  };

  const clearSearch = () => {
    setQuery('');
    setResults([]);
    setShowResults(false);
    onSearchChange('');
  };

  const getTypeColor = (type: Building['type']): string => {
    const colors = {
      academic: '#3b82f6',
      residential: '#10b981',
      administrative: '#f59e0b',
      sports: '#ef4444',
      library: '#8b5cf6',
    };
    return colors[type] || '#6366f1';
  };

  const getTypeLabel = (type: Building['type']): string => {
    const labels = {
      academic: 'Academic',
      residential: 'Residential',
      administrative: 'Admin',
      sports: 'Sports',
      library: 'Library',
    };
    return labels[type] || type;
  };

  const renderResultItem = ({ item }: { item: Building }) => (
    <TouchableOpacity
      style={styles.resultItem}
      onPress={() => handleBuildingSelect(item)}
    >
      <View style={styles.resultContent}>
        <Text style={styles.buildingName}>{item.name}</Text>
        <Text style={styles.buildingDescription} numberOfLines={1}>
          {item.description}
        </Text>
      </View>
      <View style={[styles.typeBadge, { backgroundColor: getTypeColor(item.type) }]}>
        <Text style={styles.typeText}>{getTypeLabel(item.type)}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Icon name="search" size={20} color="#6b7280" style={styles.searchIcon} />
        <TextInput
          style={styles.input}
          placeholder="Search buildings..."
          value={query}
          onChangeText={handleSearch}
          placeholderTextColor="#9ca3af"
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={clearSearch} style={styles.clearButton}>
            <Icon name="clear" size={20} color="#6b7280" />
          </TouchableOpacity>
        )}
      </View>

      {showResults && results.length > 0 && (
        <View style={styles.resultsContainer}>
          <FlatList
            data={results}
            renderItem={renderResultItem}
            keyExtractor={(item) => item.id}
            style={styles.resultsList}
            keyboardShouldPersistTaps="handled"
          />
        </View>
      )}

      {showResults && results.length === 0 && query.trim() && (
        <View style={styles.noResultsContainer}>
          <Text style={styles.noResultsText}>No buildings found</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  searchIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
  },
  clearButton: {
    padding: 4,
  },
  resultsContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    marginTop: 4,
    maxHeight: 200,
  },
  resultsList: {
    padding: 8,
  },
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  resultContent: {
    flex: 1,
  },
  buildingName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  buildingDescription: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 2,
  },
  typeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  typeText: {
    fontSize: 12,
    color: '#ffffff',
    fontWeight: '600',
  },
  noResultsContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    marginTop: 4,
    padding: 16,
    alignItems: 'center',
  },
  noResultsText: {
    fontSize: 14,
    color: '#6b7280',
  },
});