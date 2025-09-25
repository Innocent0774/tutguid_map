import React from 'react';
import { Card } from '@/components/ui/card';
import { MapPin } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <Card className="border-b bg-card/95 backdrop-blur-sm shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
              <MapPin className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">
                TUT Campus Navigator
              </h1>
              <p className="text-sm text-muted-foreground">
                Soshanguve South Campus
              </p>
            </div>
          </div>
          
          <div className="hidden md:block">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span>Soshanguve South, Gauteng, South Africa</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};