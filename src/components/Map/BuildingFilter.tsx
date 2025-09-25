import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Building, getBuildingsByType } from '@/data/campusBuildings';

interface BuildingFilterProps {
  selectedType: Building['type'] | 'all';
  onTypeChange: (type: Building['type'] | 'all') => void;
  className?: string;
}

export const BuildingFilter: React.FC<BuildingFilterProps> = ({
  selectedType,
  onTypeChange,
  className = ""
}) => {
  const buildingTypes: Array<{type: Building['type'] | 'all', label: string, icon: string}> = [
    { type: 'all', label: 'All Buildings', icon: '🏫' },
    { type: 'academic', label: 'Academic', icon: '🏛️' },
    { type: 'residential', label: 'Residences', icon: '🏠' },
    { type: 'administrative', label: 'Administrative', icon: '🏢' },
    { type: 'sports', label: 'Sports', icon: '⚽' },
    { type: 'library', label: 'Libraries', icon: '📚' }
  ];

  const getTypeColor = (type: Building['type'] | 'all') => {
    if (type === 'all') return 'bg-primary text-primary-foreground';
    
    const colors = {
      academic: 'bg-academic text-white',
      residential: 'bg-residential text-white',
      administrative: 'bg-administrative text-white',
      sports: 'bg-sports text-white',
      library: 'bg-library text-white'
    };
    return colors[type];
  };

  const getBuildingCount = (type: Building['type'] | 'all') => {
    if (type === 'all') return 12; // Total number of buildings
    return getBuildingsByType(type).length;
  };

  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {buildingTypes.map(({ type, label, icon }) => (
        <Button
          key={type}
          variant={selectedType === type ? "default" : "outline"}
          size="sm"
          onClick={() => onTypeChange(type)}
          className={`flex items-center gap-2 ${
            selectedType === type 
              ? getTypeColor(type)
              : 'hover:bg-muted/50'
          }`}
        >
          <span>{icon}</span>
          <span className="hidden sm:inline">{label}</span>
          <span className="sm:hidden">{label.split(' ')[0]}</span>
          <Badge 
            variant="secondary" 
            className={`ml-1 text-xs ${
              selectedType === type 
                ? 'bg-white/20 text-current border-white/20' 
                : ''
            }`}
          >
            {getBuildingCount(type)}
          </Badge>
        </Button>
      ))}
    </div>
  );
};