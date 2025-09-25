import React from 'react';

interface LocationMarkerProps {
  coordinates: [number, number];
  isVisible: boolean;
}

export const LocationMarker: React.FC<LocationMarkerProps> = ({
  coordinates,
  isVisible
}) => {
  if (!isVisible) return null;

  return (
    <div 
      className="absolute w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg z-20 animate-pulse"
      style={{
        transform: 'translate(-50%, -50%)',
        // This would need to be calculated based on map projection
        // For now, this is just a placeholder
      }}
    />
  );
};