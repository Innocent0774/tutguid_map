import React from 'react';
import { X, Clock, MapPin } from 'lucide-react';
import { Building } from '@/data/campusBuildings';

interface BuildingInfoProps {
  building: Building;
  onClose: () => void;
  userLocation: [number, number] | null;
  onStartTrip?: () => void;
}

export const BuildingInfo: React.FC<BuildingInfoProps> = ({
  building,
  onClose,
  userLocation,
  onStartTrip
}) => {
  const calculateDistance = (coord1: [number, number], coord2: [number, number]) => {
    const R = 6371e3;
    const φ1 = coord1[1] * Math.PI / 180;
    const φ2 = coord2[1] * Math.PI / 180;
    const Δφ = (coord2[1] - coord1[1]) * Math.PI / 180;
    const Δλ = (coord2[0] - coord1[0]) * Math.PI / 180;

    const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
              Math.cos(φ1) * Math.cos(φ2) *
              Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
  };

  const distance = userLocation
    ? calculateDistance(userLocation, building.coordinates)
    : null;

  const distanceText = distance
    ? distance < 1000
      ? `${Math.round(distance)}m away`
      : `${(distance / 1000).toFixed(1)}km away`
    : '';

  return (
    <div className="absolute bottom-6 left-0 right-0 bg-white rounded-t-2xl shadow-2xl p-6 max-h-[60vh] overflow-y-auto z-50 animate-slide-up mb-8">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
      >
        <X className="h-5 w-5 text-gray-600" />
      </button>

      <div className="mb-4">
        <div className="flex items-center gap-2 mb-2">
          <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium capitalize">
            {building.type}
          </span>
          {distanceText && (
            <div className="flex items-center gap-1 text-sm text-gray-600">
              <MapPin className="h-4 w-4" />
              <span>{distanceText}</span>
            </div>
          )}
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">{building.name}</h2>
        <p className="text-gray-600">{building.description}</p>
      </div>

      {building.facilities && building.facilities.length > 0 && (
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Facilities</h3>
          <div className="flex flex-wrap gap-2">
            {building.facilities.map((facility, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
              >
                {facility}
              </span>
            ))}
          </div>
        </div>
      )}

      {building.hours && (
        <div className="mb-6">
          <div className="flex items-center gap-2 text-gray-700">
            <Clock className="h-5 w-5" />
            <span className="text-sm">{building.hours}</span>
          </div>
        </div>
      )}

      {onStartTrip && (
        <button
          onClick={() => {
            onStartTrip();
            onClose();
          }}
          className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          <MapPin className="h-5 w-5" />
          Start Trip
        </button>
      )}
    </div>
  );
};