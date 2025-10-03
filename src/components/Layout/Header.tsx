import React from 'react';
import { MapPin, Navigation } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-card border-b shadow-sm">
      <div className="px-4 py-3">
        <div className="flex items-center mb-2">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center mr-3">
            <MapPin className="w-6 h-6 text-primary-foreground" />
          </div>
          <div className="flex-1">
            <h1 className="text-lg font-bold text-foreground">TUT Campus Navigator</h1>
            <p className="text-sm text-muted-foreground">Soshanguve South Campus</p>
          </div>
        </div>
        
        <div className="flex items-center">
          <Navigation className="w-4 h-4 text-muted-foreground mr-1" />
          <span className="text-xs text-muted-foreground">Soshanguve South, Gauteng</span>
        </div>
      </div>
    </header>
  );
};
