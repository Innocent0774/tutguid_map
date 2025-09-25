import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Navigation, Search, Building, Users, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const Index = () => {
  const features = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Interactive Campus Map",
      description: "Explore TUT Soshanguve South Campus with detailed building locations and real-time navigation."
    },
    {
      icon: <Search className="w-6 h-6" />,
      title: "Smart Search",
      description: "Quickly find buildings, facilities, and services across the campus with intelligent search."
    },
    {
      icon: <Navigation className="w-6 h-6" />,
      title: "GPS Navigation",
      description: "Get turn-by-turn directions to any campus location from your current position."
    },
    {
      icon: <Building className="w-6 h-6" />,
      title: "Building Information",
      description: "Access detailed information about facilities, hours, and contact details for each building."
    }
  ];

  const buildingTypes = [
    { type: 'Academic', count: 5, color: 'bg-academic', icon: '🏛️' },
    { type: 'Residential', count: 2, color: 'bg-residential', icon: '🏠' },
    { type: 'Administrative', count: 3, color: 'bg-administrative', icon: '🏢' },
    { type: 'Sports', count: 1, color: 'bg-sports', icon: '⚽' },
    { type: 'Library', count: 1, color: 'bg-library', icon: '📚' }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative container mx-auto px-4 py-20 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-center mb-6">
              <Badge className="bg-white/20 text-white border-white/30 backdrop-blur-sm">
                <MapPin className="w-4 h-4 mr-2" />
                TUT Soshanguve South Campus
              </Badge>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Navigate Your
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-white/80">
                Campus Experience
              </span>
            </h1>
            
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
              Discover buildings, find facilities, and navigate Tshwane University of Technology's 
              Soshanguve South Campus with our comprehensive interactive map.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/map">
                <Button 
                  size="lg" 
                  className="bg-white text-primary hover:bg-white/90 shadow-lg px-8 py-6 text-lg font-medium"
                >
                  <MapPin className="w-5 h-5 mr-2" />
                  Explore Campus Map
                </Button>
              </Link>
              
              <Button 
                variant="outline" 
                size="lg"
                className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm px-8 py-6 text-lg"
              >
                <Users className="w-5 h-5 mr-2" />
                Campus Guide
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Everything You Need to Navigate Campus
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our comprehensive campus navigation system provides all the tools you need 
              to find your way around TUT Soshanguve South Campus.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 bg-gradient-card border shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Building Types Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Campus Buildings & Facilities
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover the diverse range of facilities available across our campus, 
              from academic buildings to recreational spaces.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {buildingTypes.map((building, index) => (
              <Card key={index} className="p-6 text-center bg-card border shadow-sm hover:shadow-md transition-shadow">
                <div className={`w-16 h-16 ${building.color} rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-4 shadow-glow`}>
                  {building.icon}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {building.type}
                </h3>
                <Badge variant="secondary" className="text-sm">
                  {building.count} Building{building.count > 1 ? 's' : ''}
                </Badge>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Explore Campus?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Start navigating TUT Soshanguve South Campus today with our interactive map 
              and comprehensive building directory.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/map">
                <Button 
                  size="lg" 
                  className="bg-white text-primary hover:bg-white/90 shadow-lg px-8 py-4"
                >
                  <Navigation className="w-5 h-5 mr-2" />
                  Launch Interactive Map
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t bg-card">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center gap-3 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <MapPin className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">TUT Campus Navigator</h3>
                <p className="text-sm text-muted-foreground">Soshanguve South Campus</p>
              </div>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>Campus: 24/7 Access</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Soshanguve South, Gauteng</span>
              </div>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
            <p>© 2024 Tshwane University of Technology. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;