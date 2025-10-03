import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { searchBuildings, Building } from '@/data/campusBuildings';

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
  const [showResults, setShowResults] = useState(false);

  const handleSearch = (searchQuery: string) => {
    setQuery(searchQuery);
    onSearchChange(searchQuery);
    
    if (searchQuery.trim()) {
      const searchResults = searchBuildings(searchQuery);
      setResults(searchResults);
      setShowResults(true);
    } else {
      setResults([]);
      setShowResults(false);
    }
  };

  const handleBuildingSelect = (building: Building) => {
    setQuery(building.name);
    setShowResults(false);
    onBuildingSelect(building);
  };

  const clearSearch = () => {
    setQuery('');
    setResults([]);
    setShowResults(false);
    onSearchChange('');
  };

  const getTypeVariant = (type: Building['type']) => {
    const variants = {
      academic: 'default',
      residential: 'secondary',
      administrative: 'outline',
      sports: 'destructive',
      library: 'default',
    };
    return variants[type] || 'default';
  };

  const getTypeLabel = (type: Building['type']): string => {
    const labels = {
      academic: 'Academic',
      residential: 'Residential',
      administrative: 'Admin',
      sports: 'Sports',
      library: 'Library',
    };
    return labels[type] || type;
  };

  return (
    <div className="relative">
      <div className="relative flex items-center">
        <Search className="absolute left-3 w-5 h-5 text-muted-foreground" />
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
            size="icon"
            onClick={clearSearch}
            className="absolute right-1 h-8 w-8"
          >
            <X className="w-4 h-4" />
          </Button>
        )}
      </div>

      {showResults && results.length > 0 && (
        <div className="absolute z-50 w-full mt-1 bg-card border rounded-lg shadow-lg max-h-64 overflow-y-auto">
          {results.map((building) => (
            <button
              key={building.id}
              onClick={() => handleBuildingSelect(building)}
              className="w-full flex items-center justify-between p-3 hover:bg-accent transition-colors text-left border-b last:border-b-0"
            >
              <div className="flex-1 min-w-0 mr-2">
                <p className="font-semibold text-foreground truncate">{building.name}</p>
                <p className="text-sm text-muted-foreground truncate">{building.description}</p>
              </div>
              <Badge variant={getTypeVariant(building.type) as any}>
                {getTypeLabel(building.type)}
              </Badge>
            </button>
          ))}
        </div>
      )}

      {showResults && results.length === 0 && query.trim() && (
        <div className="absolute z-50 w-full mt-1 bg-card border rounded-lg shadow-lg p-4 text-center">
          <p className="text-sm text-muted-foreground">No buildings found</p>
        </div>
      )}
    </div>
  );
};
