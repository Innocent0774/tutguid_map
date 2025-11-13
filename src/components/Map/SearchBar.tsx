import React, { useState, useRef, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Search, X, MapPin } from 'lucide-react';
import { searchBuildings, type Building } from '@/data/campusBuildings';

interface SearchBarProps {
  onBuildingSelect: (building: Building) => void;
  onSearchChange: (query: string) => void;
  onSearchClose?: () => void;
  className?: string;
  showCloseButton?: boolean;
  onClose?: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onBuildingSelect,
  onSearchChange,
  onSearchClose,
  className = "",
  showCloseButton = false,
  onClose
}) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Building[]>([]);
  const [showResults, setShowResults] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = async (searchQuery: string) => {
    setQuery(searchQuery);
    onSearchChange(searchQuery);

    if (searchQuery.trim()) {
      try {
        const searchResults = await searchBuildings(searchQuery);
        setResults(searchResults);
        setShowResults(true);
      } catch (error) {
        console.error('Error searching buildings:', error);
        setResults([]);
        setShowResults(false);
      }
    } else {
      setResults([]);
      setShowResults(false);
    }
  };

  const handleBuildingClick = (building: Building) => {
    setQuery(building.name);
    setShowResults(false);
    onBuildingSelect(building);
    
    // Close the search drawer after a short delay for smooth UX
    setTimeout(() => {
      if (onSearchClose) {
        onSearchClose();
      }
    }, 100);
  };

  const clearSearch = () => {
    setQuery('');
    setResults([]);
    setShowResults(false);
    onSearchChange('');
  };

  const getTypeColor = (type: Building['type']) => {
    const colors = {
      academic: 'bg-academic/10 text-academic border-academic/20',
      residential: 'bg-residential/10 text-residential border-residential/20',
      administrative: 'bg-administrative/10 text-administrative border-administrative/20',
      sports: 'bg-sports/10 text-sports border-sports/20',
      library: 'bg-library/10 text-library border-library/20'
    };
    return colors[type];
  };

  return (
    <div ref={searchRef} className={`relative ${className}`}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search buildings, facilities..."
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          className="pl-10 pr-10 bg-background/95 backdrop-blur-sm border shadow-sm"
        />
        {showCloseButton && onClose && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0"
          >
            <X className="w-4 h-4" />
          </Button>
        )}
        {query && !showCloseButton && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearSearch}
            className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0"
          >
            <X className="w-4 h-4" />
          </Button>
        )}
      </div>

      {showResults && results.length > 0 && (
        <Card className="absolute top-full left-0 right-0 mt-1 bg-card/95 backdrop-blur-sm border shadow-lg z-20 max-h-80 overflow-y-auto">
          <div className="p-2">
            {results.map((building) => (
              <button
                key={building.id}
                onClick={() => handleBuildingClick(building)}
                className="w-full text-left p-3 hover:bg-muted/50 rounded-md transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-sm font-medium text-foreground truncate">
                        {building.name}
                      </h4>
                      <Badge variant="outline" className={getTypeColor(building.type)}>
                        {building.type}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {building.description}
                    </p>
                  </div>
                  <MapPin className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                </div>
              </button>
            ))}
          </div>
        </Card>
      )}

      {showResults && results.length === 0 && query.trim() && (
        <Card className="absolute top-full left-0 right-0 mt-1 bg-card/95 backdrop-blur-sm border shadow-lg z-20">
          <div className="p-4 text-center text-sm text-muted-foreground">
            No buildings found for "{query}"
          </div>
        </Card>
      )}
    </div>
  );
};