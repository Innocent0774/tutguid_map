import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Command, CommandEmpty, CommandGroup, CommandItem, CommandList } from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Search, X } from 'lucide-react';
import { Building, searchBuildings } from '../../data/campusBuildings';

interface SearchBarProps {
  onBuildingSelect: (building: Building) => void;
  onSearchChange: (query: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onBuildingSelect,
  onSearchChange,
}) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Building[]>([]);
  const [open, setOpen] = useState(false);

  const handleSearch = (text: string) => {
    setQuery(text);
    onSearchChange(text);
    
    if (text.trim()) {
      const searchResults = searchBuildings(text);
      setResults(searchResults);
      setOpen(true);
    } else {
      setResults([]);
      setOpen(false);
    }
  };

  const handleBuildingSelect = (building: Building) => {
    setQuery(building.name);
    setOpen(false);
    onBuildingSelect(building);
  };

  const clearSearch = () => {
    setQuery('');
    setResults([]);
    setOpen(false);
    onSearchChange('');
  };

  const getTypeColor = (type: Building['type']): string => {
    const typeColors = {
      academic: '#3b82f6',
      residential: '#10b981', 
      administrative: '#f59e0b',
      sports: '#ef4444',
      library: '#8b5cf6',
    };
    return typeColors[type] || '#6366f1';
  };

  const getTypeLabel = (type: Building['type']): string => {
    const typeLabels = {
      academic: 'Academic',
      residential: 'Residential',
      administrative: 'Administrative',
      sports: 'Sports',
      library: 'Library',
    };
    return typeLabels[type];
  };

  return (
    <div className="relative">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search buildings..."
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          className="pl-10 pr-10"
        />
        {query.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearSearch}
            className="absolute right-1 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      {open && results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border rounded-md shadow-lg z-50 max-h-60 overflow-auto">
          {results.map((building) => (
            <div
              key={building.id}
              onClick={() => handleBuildingSelect(building)}
              className="p-3 hover:bg-gray-100 cursor-pointer border-b last:border-b-0"
            >
              <div className="font-medium">{building.name}</div>
              <div className="text-sm text-muted-foreground truncate">{building.description}</div>
              <Badge 
                style={{ backgroundColor: getTypeColor(building.type) }}
                className="text-white text-xs mt-1"
              >
                {getTypeLabel(building.type)}
              </Badge>
            </div>
          ))}
        </div>
      )}

      {open && results.length === 0 && query.trim().length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border rounded-md shadow-lg z-50 p-4 text-center text-muted-foreground">
          No buildings found
        </div>
      )}
    </div>
  );
};
