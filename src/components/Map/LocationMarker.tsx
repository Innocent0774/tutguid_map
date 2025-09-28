import React from 'react';
import { Building } from '../../data/campusBuildings';

interface LocationMarkerProps {
  isUser?: boolean;
  color?: string;
  building?: Building;
}

export const LocationMarker: React.FC<LocationMarkerProps> = ({
  isUser = false,
  color = '#6366f1',
  building
}) => {
  if (isUser) {
    return (
      <div className="w-5 h-5 bg-blue-500 border-3 border-white rounded-full shadow-lg flex items-center justify-center">
        <div className="w-2 h-2 bg-white rounded-full" />
      </div>
    );
  }

  return (
    <div 
      className="w-8 h-8 border-3 border-white rounded-full shadow-lg flex items-center justify-center cursor-pointer hover:scale-110 transition-transform"
      style={{ backgroundColor: color }}
    >
      <div className="w-3 h-3 bg-white rounded-full" />
    </div>
  );
};