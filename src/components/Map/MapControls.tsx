import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Building } from '../../data/campusBuildings';
import { colors } from '../../styles/colors';

interface MapControlsProps {
  onCenterCampus: () => void;
  selectedBuilding: Building | null;
  userLocation: [number, number] | null;
}

export const MapControls: React.FC<MapControlsProps> = ({
  onCenterCampus,
  selectedBuilding,
  userLocation,
}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[
          styles.button,
          selectedBuilding ? styles.buttonOutline : styles.buttonPrimary
        ]}
        onPress={onCenterCampus}
      >
        <Icon 
          name="home" 
          size={16} 
          color={selectedBuilding ? colors.text : colors.background} 
        />
        <Text style={[
          styles.buttonText,
          selectedBuilding ? styles.buttonTextOutline : styles.buttonTextPrimary
        ]}>
          Campus View
        </Text>
      </TouchableOpacity>
      
      {userLocation && (
        <View style={styles.locationIndicator}>
          <Icon name="location-on" size={12} color={colors.textMuted} />
          <Text style={styles.locationText}>Location enabled</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 12,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    minWidth: 140,
    justifyContent: 'center',
    gap: 8,
  },
  buttonPrimary: {
    backgroundColor: colors.primary,
  },
  buttonOutline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.border,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '500',
  },
  buttonTextPrimary: {
    color: colors.background,
  },
  buttonTextOutline: {
    color: colors.text,
  },
  locationIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    paddingHorizontal: 8,
    gap: 4,
  },
  locationText: {
    fontSize: 10,
    color: colors.textMuted,
  },
});