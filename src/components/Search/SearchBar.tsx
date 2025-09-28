import React, { useState } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Text,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Building, searchBuildings } from '../../data/campusBuildings';
import { colors } from '../../styles/colors';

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

  const handleSearch = (text: string) => {
    setQuery(text);
    onSearchChange(text);
    
    if (text.trim()) {
      const searchResults = searchBuildings(text);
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
    const typeColors = {
      academic: colors.academic,
      residential: colors.residential,
      administrative: colors.administrative,
      sports: colors.sports,
      library: colors.library,
    };
    return typeColors[type] || colors.primary;
  };

  const getTypeLabel = (type: Building['type']): string => {
    const typeLabels = {
      academic: 'Academic',
      residential: 'Residential',
      administrative: 'Administrative',
      sports: 'Sports',
      library: 'Library',
    };
    return typeLabels[type];
  };

  const renderSearchResult = ({ item }: { item: Building }) => (
    <TouchableOpacity
      style={styles.resultItem}
      onPress={() => handleBuildingSelect(item)}
    >
      <View style={styles.resultContent}>
        <Text style={styles.resultName}>{item.name}</Text>
        <Text style={styles.resultDescription} numberOfLines={1}>
          {item.description}
        </Text>
        <View style={[styles.resultBadge, { backgroundColor: getTypeColor(item.type) }]}>
          <Text style={styles.resultBadgeText}>{getTypeLabel(item.type)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchInputContainer}>
        <Icon name="search" size={20} color={colors.textMuted} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search buildings..."
          placeholderTextColor={colors.textMuted}
          value={query}
          onChangeText={handleSearch}
          autoCapitalize="none"
          autoCorrect={false}
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={clearSearch} style={styles.clearButton}>
            <Icon name="close" size={20} color={colors.textMuted} />
          </TouchableOpacity>
        )}
      </View>

      {showResults && results.length > 0 && (
        <View style={styles.resultsContainer}>
          <FlatList
            data={results}
            renderItem={renderSearchResult}
            keyExtractor={(item) => item.id}
            style={styles.resultsList}
            keyboardShouldPersistTaps="handled"
          />
        </View>
      )}

      {showResults && results.length === 0 && query.trim().length > 0 && (
        <View style={styles.noResultsContainer}>
          <Text style={styles.noResultsText}>No buildings found</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    zIndex: 1000,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: colors.text,
    paddingVertical: 4,
  },
  clearButton: {
    marginLeft: 8,
    padding: 4,
  },
  resultsContainer: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    backgroundColor: colors.background,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    marginTop: 4,
    maxHeight: 200,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  resultsList: {
    flex: 1,
  },
  resultItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  resultContent: {
    flex: 1,
  },
  resultName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  resultDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 6,
  },
  resultBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  resultBadgeText: {
    fontSize: 10,
    fontWeight: '600',
    color: colors.background,
  },
  noResultsContainer: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    backgroundColor: colors.background,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    marginTop: 4,
    padding: 16,
    alignItems: 'center',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  noResultsText: {
    fontSize: 14,
    color: colors.textMuted,
  },
});