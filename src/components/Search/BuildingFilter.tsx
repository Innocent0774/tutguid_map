import React from 'react';
import { Button } from '@/components/ui/button';
import { Building } from '../../data/campusBuildings';

interface BuildingFilterProps {
  selectedType: Building['type'] | 'all';
  onTypeChange: (type: Building['type'] | 'all') => void;
}

export const BuildingFilter: React.FC<BuildingFilterProps> = ({
  selectedType,
  onTypeChange,
}) => {
  const buildingTypes: Array<{ type: Building['type'] | 'all'; label: string; color: string }> = [
    { type: 'all', label: 'All Buildings', color: '#6366f1' },
    { type: 'academic', label: 'Academic', color: '#3b82f6' },
    { type: 'residential', label: 'Residential', color: '#10b981' },
    { type: 'administrative', label: 'Administrative', color: '#f59e0b' },
    { type: 'sports', label: 'Sports', color: '#ef4444' },
    { type: 'library', label: 'Library', color: '#8b5cf6' },
  ];

  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {buildingTypes.map(({ type, label, color }) => (
        <Button
          key={type}
          variant={selectedType === type ? "default" : "outline"}
          size="sm"
          onClick={() => onTypeChange(type)}
          className="whitespace-nowrap"
          style={selectedType === type ? { backgroundColor: color } : {}}
        >
          {label}
        </Button>
      ))}
    </div>
  );
};