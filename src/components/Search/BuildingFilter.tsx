import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { Building } from '../../data/campusBuildings';

interface BuildingFilterProps {
  selectedType: Building['type'] | 'all';
  onTypeChange: (type: Building['type'] | 'all') => void;
}

export const BuildingFilter: React.FC<BuildingFilterProps> = ({
  selectedType,
  onTypeChange,
}) => {
  const buildingTypes: Array<{ type: Building['type'] | 'all'; label: string; color: string }> = [
    { type: 'all', label: 'All Buildings', color: '#6366f1' },
    { type: 'academic', label: 'Academic', color: '#3b82f6' },
    { type: 'residential', label: 'Residential', color: '#10b981' },
    { type: 'administrative', label: 'Administrative', color: '#f59e0b' },
    { type: 'sports', label: 'Sports', color: '#ef4444' },
    { type: 'library', label: 'Library', color: '#8b5cf6' },
  ];

  return (
    <ScrollView 
      horizontal 
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {buildingTypes.map(({ type, label, color }) => {
        const isSelected = selectedType === type;
        return (
          <TouchableOpacity
            key={type}
            style={[
              styles.filterButton,
              isSelected 
                ? [styles.selectedButton, { backgroundColor: color }]
                : styles.unselectedButton
            ]}
            onPress={() => onTypeChange(type)}
          >
            <Text
              style={[
                styles.filterText,
                isSelected ? styles.selectedText : styles.unselectedText
              ]}
            >
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 8,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    minHeight: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedButton: {
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  unselectedButton: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  selectedText: {
    color: '#ffffff',
  },
  unselectedText: {
    color: '#374151',
  },
});