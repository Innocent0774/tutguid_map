import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Home, MapPin } from 'lucide-react';
import { Building } from '@/data/campusBuildings';

interface MapControlsProps {
  onCenterCampus: () => void;
  selectedBuilding: Building | null;
  userLocation: [number, number] | null;
}

export const MapControls: React.FC<MapControlsProps> = ({
  onCenterCampus,
  selectedBuilding,
  userLocation
}) => {
  return (
    <Card className="absolute bottom-4 right-4 bg-card/95 backdrop-blur-sm border shadow-lg z-10 p-2">
      <div className="flex flex-col gap-2">
        <Button
          onClick={onCenterCampus}
          variant={selectedBuilding ? "outline" : "default"}
          size="sm"
          className="flex items-center gap-2 min-w-[140px]"
        >
          <Home className="w-4 h-4" />
          Campus View
        </Button>
        
        {userLocation && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground px-2">
            <MapPin className="w-3 h-3" />
            <span>Location enabled</span>
          </div>
        )}
      </div>
    </Card>
  );
};