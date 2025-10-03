import React from 'react';
import { Button } from '@/components/ui/button';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { Building } from '@/data/campusBuildings';

interface BuildingFilterProps {
  selectedType: Building['type'] | 'all';
  onTypeChange: (type: Building['type'] | 'all') => void;
}

export const BuildingFilter: React.FC<BuildingFilterProps> = ({
  selectedType,
  onTypeChange,
}) => {
  const buildingTypes: Array<{ type: Building['type'] | 'all'; label: string }> = [
    { type: 'all', label: 'All Buildings' },
    { type: 'academic', label: 'Academic' },
    { type: 'residential', label: 'Residential' },
    { type: 'administrative', label: 'Administrative' },
    { type: 'sports', label: 'Sports' },
    { type: 'library', label: 'Library' },
  ];

  return (
    <ScrollArea className="w-full whitespace-nowrap">
      <div className="flex gap-2 py-2">
        {buildingTypes.map(({ type, label }) => {
          const isSelected = selectedType === type;
          return (
            <Button
              key={type}
              variant={isSelected ? 'default' : 'outline'}
              size="sm"
              onClick={() => onTypeChange(type)}
              className="shrink-0"
            >
              {label}
            </Button>
          );
        })}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  );
};
