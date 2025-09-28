import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Building, getBuildingsByType } from '../../data/campusBuildings';
import { colors } from '../../styles/colors';

interface BuildingFilterProps {
  selectedType: Building['type'] | 'all';
  onTypeChange: (type: Building['type'] | 'all') => void;
}

export const BuildingFilter: React.FC<BuildingFilterProps> = ({
  selectedType,
  onTypeChange,
}) => {
  const buildingTypes: Array<{
    type: Building['type'] | 'all';
    label: string;
    emoji: string;
  }> = [
    { type: 'all', label: 'All', emoji: '🏫' },
    { type: 'academic', label: 'Academic', emoji: '🏛️' },
    { type: 'residential', label: 'Residences', emoji: '🏠' },
    { type: 'administrative', label: 'Admin', emoji: '🏢' },
    { type: 'sports', label: 'Sports', emoji: '⚽' },
    { type: 'library', label: 'Libraries', emoji: '📚' },
  ];

  const getTypeColor = (type: Building['type'] | 'all'): string => {
    if (type === 'all') return colors.primary;
    
    const typeColors = {
      academic: colors.academic,
      residential: colors.residential,
      administrative: colors.administrative,
      sports: colors.sports,
      library: colors.library,
    };
    return typeColors[type];
  };

  const getBuildingCount = (type: Building['type'] | 'all'): number => {
    if (type === 'all') return 12; // Total number of buildings
    return getBuildingsByType(type).length;
  };

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      {buildingTypes.map(({ type, label, emoji }) => {
        const isSelected = selectedType === type;
        const backgroundColor = isSelected ? getTypeColor(type) : colors.surface;
        const textColor = isSelected ? colors.background : colors.text;
        
        return (
          <TouchableOpacity
            key={type}
            style={[styles.filterButton, { backgroundColor }]}
            onPress={() => onTypeChange(type)}
            activeOpacity={0.7}
          >
            <Text style={styles.emoji}>{emoji}</Text>
            <Text style={[styles.label, { color: textColor }]}>{label}</Text>
            <View style={[
              styles.badge,
              { 
                backgroundColor: isSelected ? 'rgba(255, 255, 255, 0.2)' : colors.border 
              }
            ]}>
              <Text style={[
                styles.badgeText,
                { color: isSelected ? colors.background : colors.textSecondary }
              ]}>
                {getBuildingCount(type)}
              </Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 0,
  },
  contentContainer: {
    paddingHorizontal: 0,
    gap: 8,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 6,
  },
  emoji: {
    fontSize: 14,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
  },
  badge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
    minWidth: 20,
    alignItems: 'center',
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '600',
  },
});