import React, { useState, useRef, useEffect } from 'react';
import { CampusMap } from '@/components/Map/CampusMap';
import { SearchBar } from '@/components/Search/SearchBar';
import { type Building } from '@/data/campusBuildings';

const CampusMapPage: React.FC = () => {
  const [selectedBuildingType, setSelectedBuildingType] = useState<Building['type'] | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBuilding, setSelectedBuilding] = useState<Building | null>(null);
  const [displayedBuilding, setDisplayedBuilding] = useState<Building | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const searchTimeoutRef = useRef<NodeJS.Timeout>();

  const handleBuildingSelect = (building: Building) => {
    console.log('Building selected from search:', building.name);
    setSelectedBuilding(building);
    setDisplayedBuilding(building);
    setIsSearching(false);
    
    // Clear any pending search timeouts
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }
  };

  const handleDisplayedBuildingSelect = (building: Building | null) => {
    setDisplayedBuilding(building);
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    
    if (query.trim()) {
      setIsSearching(true);
    } else {
      setIsSearching(false);
      setDisplayedBuilding(null);
    }

    // Clear previous timeout
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    // Set a new timeout to clear searching state if user stops typing
    searchTimeoutRef.current = setTimeout(() => {
      if (!query.trim()) {
        setIsSearching(false);
      }
    }, 500);
  };

  // Clean up timeout on unmount
  useEffect(() => {
    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, []);

  // Clear searching state when a building is selected and search query is empty
  useEffect(() => {
    if (selectedBuilding && !searchQuery.trim()) {
      setIsSearching(false);
    }
  }, [selectedBuilding, searchQuery]);

  return (
    <div className="relative h-screen bg-background">
      {/* Search and Filter Controls - Overlay on top of map */}
      <div className="absolute top-10 left-4 right-4 z-30">
        <div className="space-y-4">
          <SearchBar
            onBuildingSelect={handleBuildingSelect}
            onSearchChange={handleSearchChange}
            onSearchClose={() => setIsSearching(false)}
          />
          {/* BuildingFilter component removed - filter headings are now gone */}
        </div>
      </div>

      {/* Map Container - Full screen */}
      <div className="h-full w-full overflow-hidden">
        <CampusMap
          selectedBuildingType={selectedBuildingType}
          searchQuery={searchQuery}
          onBuildingSelect={handleDisplayedBuildingSelect}
          selectedBuilding={selectedBuilding}
          displayedBuilding={displayedBuilding}
        />
      </div>
    </div>
  );
};

export default CampusMapPage;