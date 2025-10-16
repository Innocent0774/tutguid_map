import React, { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { X, MapPin, Clock, Phone, Navigation } from 'lucide-react';
import { Building } from '../../data/campusBuildings';
import { useTextToSpeech } from '@/hooks/useTextToSpeech';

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
  const { speak, isEnabled } = useTextToSpeech();

  useEffect(() => {
    if (isEnabled && building) {
      const distance = calculateDistance();
      const distanceText = distance ? `. Located ${distance}` : '';
      const facilitiesText = building.facilities?.length 
        ? `. Facilities include ${building.facilities.join(', ')}` 
        : '';
      const hoursText = building.hours ? `. Open ${building.hours}` : '';
      
      speak(`${building.name}${distanceText}. ${building.description}${facilitiesText}${hoursText}`);
    }
  }, [building.name]);

  const getTypeColor = (type: Building['type']): string => {
    const typeColors = {
      academic: '#3b82f6',
      residential: '#10b981',
      administrative: '#f59e0b',
      sports: '#ef4444',
      library: '#8b5cf6',
    };
    return typeColors[type] || '#6366f1';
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
    speak(`Opening directions to ${building.name} in Google Maps`);
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
      <Card className="w-full max-w-md max-h-[80vh] m-4 rounded-t-lg">
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-2">
              <Badge 
                style={{ backgroundColor: getTypeColor(building.type) }}
                className="text-white"
              >
                {getTypeLabel(building.type)}
              </Badge>
              
              {userLocation && (
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="h-3 w-3" />
                  <span>{calculateDistance()}</span>
                </div>
              )}
            </div>
            
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>

          <h2 className="text-xl font-bold mb-2">{building.name}</h2>
          <p className="text-sm text-muted-foreground mb-4">{building.description}</p>

          {building.facilities && building.facilities.length > 0 && (
            <div className="mb-4">
              <h3 className="text-sm font-semibold mb-2">Facilities</h3>
              <div className="flex flex-wrap gap-1">
                {building.facilities.map((facility, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {facility}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-2 mb-4">
            {building.hours && (
              <div className="flex items-center gap-2 text-sm">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span>{building.hours}</span>
              </div>
            )}
            
            {building.contact && (
              <button 
                className="flex items-center gap-2 text-sm text-primary hover:underline"
                onClick={() => window.open(`tel:${building.contact}`, '_self')}
              >
                <Phone className="h-4 w-4" />
                <span>{building.contact}</span>
              </button>
            )}
          </div>

          <Button onClick={openDirections} className="w-full">
            <Navigation className="h-4 w-4 mr-2" />
            Get Directions
          </Button>
        </div>
      </Card>
    </div>
  );
};
