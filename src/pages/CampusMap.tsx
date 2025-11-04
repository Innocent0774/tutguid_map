import React, { useState } from 'react';
import { Header } from '@/components/Layout/Header';
import { CampusMap } from '@/components/Map/CampusMap';
import { SearchBar } from '@/components/Search/SearchBar';
import { BuildingFilter } from '@/components/Search/BuildingFilter';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from '@/components/ui/drawer';
import { Search, Filter } from 'lucide-react';
import { type Building } from '@/data/campusBuildings';

const CampusMapPage: React.FC = () => {
  const [selectedBuildingType, setSelectedBuildingType] = useState<Building['type'] | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBuilding, setSelectedBuilding] = useState<Building | null>(null);
  const [isSearchDrawerOpen, setIsSearchDrawerOpen] = useState(false);

  const handleBuildingSelect = (building: Building | null) => {
    setSelectedBuilding(building);
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      <Header />
      
      {/* Desktop Search and Filter Controls */}
      <Card className="hidden md:block mx-4 my-4 p-4 bg-card/95 backdrop-blur-sm border shadow-sm relative z-20">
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

      {/* Mobile Search Drawer */}
      <div className="md:hidden mx-4 mt-4 relative z-20">
        <Drawer onOpenChange={setIsSearchDrawerOpen}>
          <DrawerTrigger asChild>
            <Button variant="outline" className="w-full flex items-center gap-2 justify-center">
              <Search className="h-4 w-4" />
              Search & Filter Buildings
              <Filter className="h-4 w-4" />
            </Button>
          </DrawerTrigger>
          <DrawerContent className="max-h-[80vh] z-50">
            <DrawerHeader>
              <DrawerTitle>Search & Filter</DrawerTitle>
            </DrawerHeader>
            <div className="p-4 space-y-4 overflow-y-auto">
              <SearchBar
                onBuildingSelect={handleBuildingSelect}
                onSearchChange={handleSearchChange}
              />
              
              <BuildingFilter
                selectedType={selectedBuildingType}
                onTypeChange={setSelectedBuildingType}
              />
            </div>
          </DrawerContent>
        </Drawer>
      </div>

      {/* Map Container */}
      <div className="flex-1 mx-2 md:mx-4 my-2 md:my-0 md:mb-4 rounded-lg shadow-lg relative">
        <CampusMap
          selectedBuildingType={selectedBuildingType}
          searchQuery={searchQuery}
          onBuildingSelect={handleBuildingSelect}
          isSearchDrawerOpen={isSearchDrawerOpen}
        />
      </div>
    </div>
  );
};

export default CampusMapPage;