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
  const [isSelecting, setIsSelecting] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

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

    // Don't show results if we're in the middle of selecting a building
    if (isSelecting) {
      return;
    }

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
    // Prevent any new searches while we're selecting
    setIsSelecting(true);
    
    setQuery(building.name);
    setShowResults(false);
    setResults([]);
    onBuildingSelect(building);
    
    // Remove focus from input to prevent immediate reopening
    if (inputRef.current) {
      inputRef.current.blur();
    }
    
    // Call onSearchClose if provided
    if (onSearchClose) {
      onSearchClose();
    }
    
    // Reset the selecting flag after a longer delay
    setTimeout(() => {
      setIsSelecting(false);
    }, 2000); // Longer delay to ensure selection is complete
  };

  const clearSearch = () => {
    setQuery('');
    setResults([]);
    setShowResults(false);
    onSearchChange('');
    setIsSelecting(false);
    
    // Focus back on input after clear
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const handleInputFocus = () => {
    // Don't show results if we recently selected a building
    if (isSelecting) {
      return;
    }
    
    // Only show results if we have a query, results, and aren't selecting
    if (query.trim() && results.length > 0) {
      setShowResults(true);
    }
  };

  const handleInputBlur = () => {
    // Small delay to allow for click events to register
    setTimeout(() => {
      if (!isSelecting) {
        setShowResults(false);
      }
    }, 150);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setShowResults(false);
      if (inputRef.current) {
        inputRef.current.blur();
      }
    }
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
          ref={inputRef}
          type="text"
          placeholder="Search buildings, facilities..."
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          onFocus={handleInputFocus}
          onBlur={handleInputBlur}
          onKeyDown={handleInputKeyDown}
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
        <Card className="absolute top-full left-0 right-0 mt-1 bg-card/95 backdrop-blur-sm border shadow-lg z-50 max-h-80 overflow-y-auto">
          <div className="p-2">
            {results.map((building) => (
              <button
                key={building.id}
                onClick={() => handleBuildingClick(building)}
                className="w-full text-left p-3 hover:bg-muted/50 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-primary/20"
                onMouseDown={(e) => e.preventDefault()} // Prevent input blur before click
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

      {showResults && results.length === 0 && query.trim() && !isSelecting && (
        <Card className="absolute top-full left-0 right-0 mt-1 bg-card/95 backdrop-blur-sm border shadow-lg z-50">
          <div className="p-4 text-center text-sm text-muted-foreground">
            No buildings found for "{query}"
          </div>
        </Card>
      )}
    </div>
  );
};