import React from 'react';
import { Button } from '@/components/ui/button';
import { Home, MapPin } from 'lucide-react';
import { Building } from '../../data/campusBuildings';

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
    <div className="absolute bottom-5 right-5 bg-white rounded-lg p-3 shadow-lg">
      <Button
        variant={selectedBuilding ? "outline" : "default"}
        size="sm"
        onClick={onCenterCampus}
        className="flex items-center gap-2"
      >
        <Home className="h-4 w-4" />
        Campus View
      </Button>
      
      {userLocation && (
        <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
          <MapPin className="h-3 w-3" />
          <span>Location enabled</span>
        </div>
      )}
    </div>
  );
};
