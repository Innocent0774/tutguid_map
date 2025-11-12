import React, { useState } from 'react';
import { Header } from '@/components/Layout/Header';
import { CampusMap } from '@/components/Map/CampusMap';
import { SearchBar } from '@/components/Search/SearchBar';
import { BuildingFilter } from '@/components/Search/BuildingFilter';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Search, Filter, X } from 'lucide-react';
import { type Building } from '@/data/campusBuildings';

const CampusMapPage: React.FC = () => {
  const [selectedBuildingType, setSelectedBuildingType] = useState<Building['type'] | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBuilding, setSelectedBuilding] = useState<Building | null>(null);
  const [displayedBuilding, setDisplayedBuilding] = useState<Building | null>(null);
  const [isMobileSearchVisible, setIsMobileSearchVisible] = useState(false);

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

  const handleCloseMobileSearch = () => {
    setIsMobileSearchVisible(false);
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      <Header />
      
      {/* Desktop Search and Filter Controls */}
      <Card className="hidden md:block mx-4 my-4 p-4 bg-card/95 backdrop-blur-sm border shadow-md relative z-20">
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

      {/* Mobile Search Toggle */}
      <div className="md:hidden mx-4 mt-3 relative z-20">
        <Button
          variant="outline"
          className="w-full flex items-center gap-2 justify-center shadow-md hover:shadow-lg transition-all duration-200 bg-card h-11"
          onClick={() => setIsMobileSearchVisible(!isMobileSearchVisible)}
        >
          <Search className="h-4 w-4" />
          <span className="font-medium">Search & Filter Buildings</span>
          <Filter className="h-4 w-4" />
        </Button>
      </div>

      {/* Mobile Search Overlay */}
      {isMobileSearchVisible && (
        <div className="md:hidden fixed top-0 left-0 right-0 z-40 bg-background/95 backdrop-blur-sm border-b shadow-lg">
          <div className="p-4 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Search & Filter</h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleCloseMobileSearch}
                className="h-8 w-8"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <SearchBar
              onBuildingSelect={handleBuildingSelect}
              onSearchChange={handleSearchChange}
              onSearchClose={handleCloseMobileSearch}
            />
            <BuildingFilter
              selectedType={selectedBuildingType}
              onTypeChange={setSelectedBuildingType}
            />
          </div>
        </div>
      )}

      {/* Map Container */}
      <div className="flex-1 mx-3 md:mx-4 my-3 md:my-0 md:mb-4 rounded-lg shadow-xl overflow-hidden relative">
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