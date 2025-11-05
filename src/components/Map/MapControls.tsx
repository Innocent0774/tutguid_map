import React from 'react';
import { Button } from '@/components/ui/button';
import { Home, MapPin, Navigation, Volume2, VolumeX, XCircle } from 'lucide-react';
import { Building } from '../../data/campusBuildings';

interface MapControlsProps {
  onCenterCampus: () => void;
  selectedBuilding: Building | null;
  userLocation: [number, number] | null;
  onStartTrip?: () => void;
  onStartNavigation?: () => void;
  onStopNavigation?: () => void;
  isRouteReady?: boolean;
  isNavigating?: boolean;
  voiceEnabled?: boolean;
  onToggleVoice?: () => void;
  isSearchDrawerOpen?: boolean;
}

export const MapControls: React.FC<MapControlsProps> = ({
  onCenterCampus,
  selectedBuilding,
  userLocation,
  onStartTrip,
  onStartNavigation,
  onStopNavigation,
  isRouteReady = false,
  isNavigating = false,
  voiceEnabled = false,
  onToggleVoice,
  isSearchDrawerOpen = false,
}) => {
  // Hide completely on mobile when search drawer is open
  if (isSearchDrawerOpen) {
    return null;
  }

  return (
    <div 
      className="absolute bottom-20 md:bottom-5 right-3 md:right-5 bg-card border rounded-lg p-2 md:p-3 shadow-lg space-y-2 flex flex-col"
      style={{ zIndex: 9999 }}
    >
      {onToggleVoice && (
        <Button
          variant={voiceEnabled ? "default" : "outline"}
          size="sm"
          onClick={onToggleVoice}
          className="flex items-center gap-1 md:gap-2 text-xs md:text-sm w-full justify-center"
        >
          {voiceEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          <span>{voiceEnabled ? 'Voice On' : 'Voice Off'}</span>
        </Button>
      )}
      
      
      {selectedBuilding && onStartTrip && !isNavigating && (
        <Button
          variant="default"
          size="sm"
          onClick={onStartTrip}
          className="flex items-center gap-1 md:gap-2 text-xs md:text-sm w-full justify-center"
        >
          <Navigation className="h-4 w-4" />
          <span>Start Trip</span>
        </Button>
      )}
      
      {isRouteReady && onStartNavigation && !isNavigating && (
        <Button
          variant="default"
          size="sm"
          onClick={onStartNavigation}
          className="flex items-center gap-1 md:gap-2 text-xs md:text-sm w-full justify-center bg-gradient-to-r from-primary to-primary/80 hover:opacity-90"
        >
          <Navigation className="h-4 w-4" />
          <span>Start Navigation</span>
        </Button>
      )}
      
      {isNavigating && (
        <>
          {onStopNavigation && (
            <Button
              variant="destructive"
              size="sm"
              onClick={onStopNavigation}
              className="flex items-center gap-1 md:gap-2 text-xs md:text-sm w-full justify-center"
            >
              <XCircle className="h-4 w-4" />
              <span>Stop Navigation</span>
            </Button>
          )}
          
          <div className="flex items-center gap-1 px-3 py-2 bg-primary text-primary-foreground rounded-md text-xs md:text-sm w-full justify-center font-medium">
            <Navigation className="h-4 w-4 animate-pulse" />
            <span>Navigating...</span>
          </div>
        </>
      )}
      
      <Button
        variant={selectedBuilding ? "outline" : "default"}
        size="sm"
        onClick={onCenterCampus}
        className="flex items-center gap-1 md:gap-2 text-xs md:text-sm w-full justify-center"
      >
        <Home className="h-4 w-4" />
        <span>Campus View</span>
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