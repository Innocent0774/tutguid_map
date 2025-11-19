import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Building, getBuildingCountByType } from '@/data/campusBuildings';

//interface for props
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
  const [buildingCounts, setBuildingCounts] = useState<Record<string, number>>({});

  const buildingTypes: Array<{type: Building['type'] | 'all', label: string, icon: string}> = [
    { type: 'all', label: 'All Buildings', icon: '🏫' },
    { type: 'academic', label: 'Academic', icon: '🏛️' },
    { type: 'office', label: 'Office', icon: '🏛️' },
    { type: 'residential', label: 'Residences', icon: '🏠' },
    { type: 'administrative', label: 'Administrative', icon: '🏢' },
    { type: 'sports', label: 'Sports', icon: '⚽' },
    { type: 'library', label: 'Libraries', icon: '📚' }
  ];

  useEffect(() => {
    const fetchCounts = async () => {
      const counts: Record<string, number> = {};
      for (const { type } of buildingTypes) {
        try {
          counts[type] = await getBuildingCountByType(type);
        } catch (error) {
          console.error(`Error fetching count for ${type}:`, error);
          counts[type] = 0; // fallback
        }
      }
      setBuildingCounts(counts);
    };
    fetchCounts();
  }, []);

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
    return buildingCounts[type] || 0;
  };

  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {buildingTypes.map(({ type, label, icon }) => (
        <Button
          key={type}
          variant={selectedType === type ? "default" : "outline"}
          size="sm"
          onClick={() => onTypeChange(type)}
          className={`flex items-center gap-1.5 transition-all duration-200 shadow-sm hover:shadow-md ${
            selectedType === type 
              ? `${getTypeColor(type)} scale-105`
              : 'hover:bg-muted/50 hover:scale-105'
          }`}
        >
          <span className="text-base">{icon}</span>
          <span className="hidden sm:inline font-medium">{label}</span>
          <span className="sm:hidden font-medium">{label.split(' ')[0]}</span>
          <Badge 
            variant="secondary" 
            className={`ml-0.5 text-xs font-semibold ${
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