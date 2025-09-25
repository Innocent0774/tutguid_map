import React from 'react';
import { Building } from '@/data/campusBuildings';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { X, MapPin, Clock, Phone, Navigation } from 'lucide-react';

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
  const getTypeColor = (type: Building['type']) => {
    const colors = {
      academic: 'bg-academic text-white',
      residential: 'bg-residential text-white',
      administrative: 'bg-administrative text-white',
      sports: 'bg-sports text-white',
      library: 'bg-library text-white'
    };
    return colors[type];
  };

  const getTypeLabel = (type: Building['type']) => {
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
    const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
    window.open(url, '_blank');
  };

  return (
    <Card className="absolute top-4 left-4 right-4 md:right-auto md:w-96 bg-card/95 backdrop-blur-sm border shadow-lg z-10">
      <div className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Badge className={getTypeColor(building.type)}>
                {getTypeLabel(building.type)}
              </Badge>
              {userLocation && (
                <Badge variant="secondary" className="text-xs">
                  <MapPin className="w-3 h-3 mr-1" />
                  {calculateDistance()}
                </Badge>
              )}
            </div>
            <h3 className="text-lg font-semibold text-foreground leading-tight">
              {building.name}
            </h3>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="shrink-0 ml-2"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
          {building.description}
        </p>

        {building.facilities && building.facilities.length > 0 && (
          <div className="mb-4">
            <h4 className="text-sm font-medium text-foreground mb-2">Facilities</h4>
            <div className="flex flex-wrap gap-1">
              {building.facilities.map((facility, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {facility}
                </Badge>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-2 mb-4">
          {building.hours && (
            <div className="flex items-center gap-2 text-sm">
              <Clock className="w-4 h-4 text-muted-foreground shrink-0" />
              <span className="text-foreground">{building.hours}</span>
            </div>
          )}
          
          {building.contact && (
            <div className="flex items-center gap-2 text-sm">
              <Phone className="w-4 h-4 text-muted-foreground shrink-0" />
              <a 
                href={`tel:${building.contact}`}
                className="text-primary hover:underline"
              >
                {building.contact}
              </a>
            </div>
          )}
        </div>

        <div className="flex gap-2">
          <Button
            onClick={openDirections}
            className="flex-1 bg-gradient-primary text-primary-foreground"
            size="sm"
          >
            <Navigation className="w-4 h-4 mr-2" />
            Directions
          </Button>
        </div>
      </div>
    </Card>
  );
};