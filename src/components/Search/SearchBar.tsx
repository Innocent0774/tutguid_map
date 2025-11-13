import React, { useState, useEffect } from 'react';
import { Search, X, MapPin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { searchBuildings, Building, CAMPUS_CENTER } from '@/data/campusBuildings';

interface GeocodeResult {
  id: string;
  place_name: string;
  center: [number, number];
  place_type: string[];
  text: string;
}

interface SearchBarProps {
  onBuildingSelect: (building: Building) => void;
  onSearchChange: (query: string) => void;
  onSearchClose?: () => void;
  showCloseButton?: boolean;
  onClose?: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onBuildingSelect,
  onSearchChange,
  onSearchClose,
  showCloseButton = false,
  onClose,
}) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Building[]>([]);
  const [geocodeResults, setGeocodeResults] = useState<GeocodeResult[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [mapboxToken, setMapboxToken] = useState<string>('');

  useEffect(() => {
    const token = localStorage.getItem('mapbox_token') || '';
    setMapboxToken(token);
  }, []);

  const searchMapboxLocations = async (searchQuery: string) => {
    if (!mapboxToken || searchQuery.trim().length < 3) return [];
    
    try {
      // South Africa bounding box: [west, south, east, north]
      const bbox = '16.45,-34.84,32.89,-22.13';
      // TUT campus coordinates for proximity bias
      const proximity = `${CAMPUS_CENTER[0]},${CAMPUS_CENTER[1]}`;
      
      const response = await fetch(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(searchQuery)}.json?` +
        `access_token=${mapboxToken}&` +
        `bbox=${bbox}&` +
        `proximity=${proximity}&` +
        `country=ZA&` +
        `types=address,poi,place,locality,neighborhood&` +
        `language=en&` +
        `limit=5`
      );
      
      if (response.ok) {
        const data = await response.json();
        return data.features || [];
      }
    } catch (error) {
      console.error('Mapbox geocoding error:', error);
    }
    return [];
  };

  const handleSearch = async (searchQuery: string) => {
    setQuery(searchQuery);
    onSearchChange(searchQuery);

    if (searchQuery.trim()) {
      // Search local campus buildings
      const buildingResults = await searchBuildings(searchQuery);
      setResults(buildingResults);

      // Search broader locations via Mapbox
      const locationResults = await searchMapboxLocations(searchQuery);
      setGeocodeResults(locationResults);

      setShowResults(true);
    } else {
      setResults([]);
      setGeocodeResults([]);
      setShowResults(false);
    }
  };

  const handleBuildingSelect = (building: Building) => {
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

  const handleLocationSelect = (location: GeocodeResult) => {
    // Convert geocode result to Building format
    const locationAsBuilding: Building = {
      id: location.id,
      name: location.text,
      type: 'administrative',
      coordinates: location.center,
      description: location.place_name,
      facilities: []
    };
    
    setQuery(location.place_name);
    setShowResults(false);
    onBuildingSelect(locationAsBuilding);
    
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
    setGeocodeResults([]);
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
        {onClose ? (
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="absolute right-1 h-8 w-8"
          >
            <X className="w-4 h-4" />
          </Button>
        ) : query.length > 0 && (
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

      {showResults && (results.length > 0 || geocodeResults.length > 0) && (
        <div className="absolute z-50 w-full mt-1 bg-card border rounded-lg shadow-lg max-h-96 overflow-y-auto">
          {/* Campus Buildings Section */}
          {results.length > 0 && (
            <div>
              <div className="px-3 py-2 bg-muted/50 text-xs font-semibold text-muted-foreground border-b">
                Campus Buildings
              </div>
              {results.map((building) => (
                <button
                  key={building.id}
                  onClick={() => handleBuildingSelect(building)}
                  className="w-full flex items-center justify-between p-3 hover:bg-accent transition-colors text-left border-b"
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
          
          {/* Mapbox Locations Section */}
          {geocodeResults.length > 0 && (
            <div>
              <div className="px-3 py-2 bg-muted/50 text-xs font-semibold text-muted-foreground border-b">
                Other Locations in South Africa
              </div>
              {geocodeResults.map((location) => (
                <button
                  key={location.id}
                  onClick={() => handleLocationSelect(location)}
                  className="w-full flex items-start gap-2 p-3 hover:bg-accent transition-colors text-left border-b last:border-b-0"
                >
                  <MapPin className="w-4 h-4 mt-0.5 text-muted-foreground flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-foreground truncate">{location.text}</p>
                    <p className="text-sm text-muted-foreground truncate">{location.place_name}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {showResults && results.length === 0 && geocodeResults.length === 0 && query.trim() && (
        <div className="absolute z-50 w-full mt-1 bg-card border rounded-lg shadow-lg p-4 text-center">
          <p className="text-sm text-muted-foreground">No locations found</p>
        </div>
      )}
    </div>
  );
};