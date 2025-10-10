import React from 'react';
import { Button } from '@/components/ui/button';
import { Home, MapPin, Navigation } from 'lucide-react';
import { Building } from '../../data/campusBuildings';

interface MapControlsProps {
  onCenterCampus: () => void;
  selectedBuilding: Building | null;
  userLocation: [number, number] | null;
  onStartTrip?: () => void;
}

export const MapControls: React.FC<MapControlsProps> = ({
  onCenterCampus,
  selectedBuilding,
  userLocation,
  onStartTrip,
}) => {
  return (
    <div className="absolute bottom-3 md:bottom-5 right-3 md:right-5 bg-card border rounded-lg p-2 md:p-3 shadow-lg z-10">
      {selectedBuilding && onStartTrip && (
        <Button
          variant="default"
          size="sm"
          onClick={onStartTrip}
          className="flex items-center gap-1 md:gap-2 text-xs md:text-sm mb-2 w-full"
        >
          <Navigation className="h-3 w-3 md:h-4 md:w-4" />
          <span>Start Trip</span>
        </Button>
      )}
      
      <Button
        variant={selectedBuilding ? "outline" : "default"}
        size="sm"
        onClick={onCenterCampus}
        className="flex items-center gap-1 md:gap-2 text-xs md:text-sm w-full"
      >
        <Home className="h-3 w-3 md:h-4 md:w-4" />
        <span className="hidden sm:inline">Campus View</span>
      </Button>
      
      {userLocation && (
        <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
          <MapPin className="h-3 w-3" />
          <span className="hidden sm:inline">Location enabled</span>
        </div>
      )}
    </div>
  );
};
