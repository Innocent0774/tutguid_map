import React, { useState } from 'react';
import { Header } from '@/components/Layout/Header';
import { CampusMap } from '@/components/Map/CampusMap';
import { SearchBar } from '@/components/Search/SearchBar';
import { BuildingFilter } from '@/components/Search/BuildingFilter';
import { Card } from '@/components/ui/card';
import { type Building } from '@/data/campusBuildings';

const CampusMapPage: React.FC = () => {
  const [selectedBuildingType, setSelectedBuildingType] = useState<Building['type'] | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBuilding, setSelectedBuilding] = useState<Building | null>(null);

  const handleBuildingSelect = (building: Building | null) => {
    setSelectedBuilding(building);
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      <Header />
      
      {/* Search and Filter Controls */}
      <Card className="mx-4 my-4 p-4 bg-card/95 backdrop-blur-sm border shadow-sm">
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
      </Card>

      {/* Map Container */}
      <div className="flex-1 mx-4 mb-4 rounded-lg overflow-hidden shadow-lg">
        <CampusMap
          selectedBuildingType={selectedBuildingType}
          searchQuery={searchQuery}
          onBuildingSelect={handleBuildingSelect}
        />
      </div>
    </div>
  );
};

export default CampusMapPage;