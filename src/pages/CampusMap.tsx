import React, { useState } from 'react';

import { CampusMap } from '@/components/Map/CampusMap';
import { SearchBar } from '@/components/Search/SearchBar';
import { BuildingFilter } from '@/components/Search/BuildingFilter';



import { type Building } from '@/data/campusBuildings';

const CampusMapPage: React.FC = () => {
  const [selectedBuildingType, setSelectedBuildingType] = useState<Building['type'] | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBuilding, setSelectedBuilding] = useState<Building | null>(null);
  const [displayedBuilding, setDisplayedBuilding] = useState<Building | null>(null);


  const handleBuildingSelect = (building: Building | null) => {
    setSelectedBuilding(building);
  };

  const handleDisplayedBuildingSelect = (building: Building | null) => {
    setDisplayedBuilding(building);
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setDisplayedBuilding(null);
    }
  };



  return (
    <div className="relative h-screen bg-background">
      {/* Search and Filter Controls - Overlay on top of map */}
      <div className="absolute top-10 left-4 right-4 z-30"> {/* position of the serchbar */}
        <div className="space-y-4">
          <SearchBar
            onBuildingSelect={handleBuildingSelect}
            onSearchChange={handleSearchChange}
          />

          <BuildingFilter
            selectedType={selectedBuildingType}
            onTypeChange={setSelectedBuildingType}
          />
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