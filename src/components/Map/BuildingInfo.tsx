import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Modal,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Building } from '../../data/campusBuildings';
import { colors } from '../../styles/colors';

interface BuildingInfoProps {
  building: Building;
  onClose: () => void;
  userLocation?: [number, number] | null;
}

export const BuildingInfo: React.FC<BuildingInfoProps> = ({
  building,
  onClose,
  userLocation
}) => {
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
    const labels = {
      academic: 'Academic Building',
      residential: 'Residence',
      administrative: 'Administrative',
      sports: 'Sports Facility',
      library: 'Library'
    };
    return labels[type];
  };

  const calculateDistance = () => {
    if (!userLocation) return null;

    const [userLng, userLat] = userLocation;
    const [buildingLng, buildingLat] = building.coordinates;

    // Simple distance calculation (Haversine formula)
    const R = 6371; // Earth's radius in kilometers
    const dLat = (buildingLat - userLat) * Math.PI / 180;
    const dLng = (buildingLng - userLng) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(userLat * Math.PI / 180) * Math.cos(buildingLat * Math.PI / 180) * 
      Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    const distance = R * c * 1000; // Convert to meters

    if (distance < 1000) {
      return `${Math.round(distance)}m away`;
    } else {
      return `${(distance / 1000).toFixed(1)}km away`;
    }
  };

  const openDirections = () => {
    const [lng, lat] = building.coordinates;
    const url = `https://maps.google.com/maps?daddr=${lat},${lng}`;
    Linking.openURL(url);
  };

  return (
    <Modal
      visible={true}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <View style={styles.header}>
            <View style={styles.headerContent}>
              <View style={[styles.typeBadge, { backgroundColor: getTypeColor(building.type) }]}>
                <Text style={styles.typeBadgeText}>{getTypeLabel(building.type)}</Text>
              </View>
              
              {userLocation && (
                <View style={styles.distanceBadge}>
                  <Icon name="location-on" size={12} color={colors.textMuted} />
                  <Text style={styles.distanceText}>{calculateDistance()}</Text>
                </View>
              )}
            </View>
            
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Icon name="close" size={20} color={colors.text} />
            </TouchableOpacity>
          </View>

          <Text style={styles.buildingName}>{building.name}</Text>
          <Text style={styles.description}>{building.description}</Text>

          {building.facilities && building.facilities.length > 0 && (
            <View style={styles.facilitiesSection}>
              <Text style={styles.sectionTitle}>Facilities</Text>
              <View style={styles.facilitiesContainer}>
                {building.facilities.map((facility, index) => (
                  <View key={index} style={styles.facilityBadge}>
                    <Text style={styles.facilityText}>{facility}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          <View style={styles.infoSection}>
            {building.hours && (
              <View style={styles.infoRow}>
                <Icon name="access-time" size={16} color={colors.textMuted} />
                <Text style={styles.infoText}>{building.hours}</Text>
              </View>
            )}
            
            {building.contact && (
              <TouchableOpacity 
                style={styles.infoRow}
                onPress={() => Linking.openURL(`tel:${building.contact}`)}
              >
                <Icon name="phone" size={16} color={colors.textMuted} />
                <Text style={[styles.infoText, styles.phoneText]}>{building.contact}</Text>
              </TouchableOpacity>
            )}
          </View>

          <TouchableOpacity style={styles.directionsButton} onPress={openDirections}>
            <Icon name="navigation" size={16} color={colors.background} />
            <Text style={styles.directionsText}>Get Directions</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: colors.card,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 20,
    maxHeight: '80%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  headerContent: {
    flex: 1,
    flexDirection: 'row',
    gap: 8,
  },
  typeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  typeBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.background,
  },
  distanceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  distanceText: {
    fontSize: 10,
    color: colors.textMuted,
    fontWeight: '500',
  },
  closeButton: {
    padding: 4,
  },
  buildingName: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
    marginBottom: 16,
  },
  facilitiesSection: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  facilitiesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  facilityBadge: {
    backgroundColor: colors.surface,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  facilityText: {
    fontSize: 10,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  infoSection: {
    gap: 8,
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  infoText: {
    fontSize: 14,
    color: colors.text,
  },
  phoneText: {
    color: colors.primary,
  },
  directionsButton: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    gap: 8,
  },
  directionsText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.background,
  },
});