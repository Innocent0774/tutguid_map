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
  const [displayedBuilding, setDisplayedBuilding] = useState<Building | null>(null);
  const [isSearchDrawerOpen, setIsSearchDrawerOpen] = useState(false);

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

  const handleCloseSearchDrawer = () => {
    setIsSearchDrawerOpen(false);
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

      {/* Mobile Search Drawer */}
      <div className="md:hidden mx-4 mt-3 relative z-20">
        <Drawer open={isSearchDrawerOpen} onOpenChange={setIsSearchDrawerOpen}>
          <DrawerTrigger asChild>
            <Button 
              variant="outline" 
              className="w-full flex items-center gap-2 justify-center shadow-md hover:shadow-lg transition-all duration-200 bg-card h-11"
            >
              <Search className="h-4 w-4" />
              <span className="font-medium">Search & Filter Buildings</span>
              <Filter className="h-4 w-4" />
            </Button>
          </DrawerTrigger>
          <DrawerContent className="max-h-[80vh] z-50 bg-background">
            <DrawerHeader className="border-b pb-3">
              <DrawerTitle className="text-lg font-semibold">Search & Filter</DrawerTitle>
            </DrawerHeader>
            <div className="p-4 space-y-4 overflow-y-auto">
              <SearchBar
                onBuildingSelect={handleBuildingSelect}
                onSearchChange={handleSearchChange}
                onSearchClose={handleCloseSearchDrawer}
              />
              
              <div className="pt-2">
                <BuildingFilter
                  selectedType={selectedBuildingType}
                  onTypeChange={setSelectedBuildingType}
                />
              </div>
            </div>
          </DrawerContent>
        </Drawer>
      </div>

      {/* Map Container */}
      <div className="flex-1 mx-3 md:mx-4 my-3 md:my-0 md:mb-4 rounded-lg shadow-xl overflow-hidden relative">
      <CampusMap
          selectedBuildingType={selectedBuildingType}
          searchQuery={searchQuery}
          onBuildingSelect={handleDisplayedBuildingSelect}
          isSearchDrawerOpen={isSearchDrawerOpen}
          selectedBuilding={selectedBuilding}
          displayedBuilding={displayedBuilding}
        />
      </div>
    </div>
  );
};

export default CampusMapPage;