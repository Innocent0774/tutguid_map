import API from '../api/api.tsx';

export interface Building {
  id: string;
  name: string;
  type: 'academic' | 'office'| 'residential' | 'administrative' | 'sports' | 'library';
  coordinates: [number, number]; // [longitude, latitude]
  description: string;
  facilities: string[];
  contact?: string;
  hours?: string;
}

// TUT Soshanguve South Campus building data
// Coordinates are approximate and centered around the campus area
export const campusBuildings = async (): Promise<Building[]> => {
  const res = await API.get('/buildings');
  return res.data;
};

export const getBuildingsByType = async (type: Building['type']) => {
  const res = await API.get(`/map-search/type?type=${type}`);
  return res.data;
};


export const searchBuildings = async (query: string) => {
  console.log("Searching backend for:", query); // <--- debug log
  const res = await API.get(`/map-search/search?query=${query}`);
  return res.data;
};

export const getFilteredBuildings = async (type: Building['type'] | 'all', query: string) => {
  const params = new URLSearchParams();
  if (type !== 'all') params.append('type', type);
  if (query) params.append('query', query);
  const res = await API.get(`/map-search/filter?${params.toString()}`);
  return res.data;
};

export const getBuildingCountByType = async (type: Building['type'] | 'all') => {
  const res = await API.get(`/map-search/count/${type}`);
  return res.data.count;
};

// Campus center coordinates for map initialization
export const CAMPUS_CENTER: [number, number] = [28.095300, -25.541500];
export const CAMPUS_BOUNDS = {
  north: -25.5392,
  south: -25.5432,
  east: 28.1009,
  west: 28.0949
};