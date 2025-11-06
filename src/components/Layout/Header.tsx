import React from 'react';
import { MapPin, Navigation } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-card border-b shadow-md pt-safe sticky top-0 z-30 backdrop-blur-sm bg-card/95 mt-16">
      <div className="px-3 md:px-4 py-2 md:py-3">
        <div className="flex items-center">
          <div className="w-8 h-8 md:w-10 md:h-10 bg-primary rounded-lg flex items-center justify-center mr-2 md:mr-3 shrink-0 bg-black">
            <MapPin className="w-5 h-5 md:w-6 md:h-6 text-primary-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-base md:text-lg font-bold text-foreground truncate">TUT Guide</h1>
            <div className="flex items-center gap-1 md:gap-2 text-xs text-muted-foreground">
              <Navigation className="w-3 h-3 md:w-4 md:h-4 shrink-0" />
              <span className="truncate">Soshanguve South Campus</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
