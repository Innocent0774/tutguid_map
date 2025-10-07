export interface Building {
  id: string;
  name: string;
  type: 'academic' | 'residential' | 'administrative' | 'sports' | 'library';
  coordinates: [number, number]; // [longitude, latitude]
  description: string;
  facilities: string[];
  contact?: string;
  hours?: string;
}

// TUT Soshanguve South Campus building data
// Coordinates are approximate and centered around the campus area
export const campusBuildings: Building[] = [
  {
    id: "main-admin",
    name: "One-Stop Student Services",
    type: "administrative",
    coordinates: [28.095280892584363, -25.540517398726074],
    description: "Central administrative hub for TUT Soshanguve South Campus. Houses student services, registrar, and management offices.",
    facilities: ["Student Services", "Registrar Office", "Finance Department", "IT Support", "Human Resources"],
    contact: "+27 12 382 5911",
    hours: "08:00 - 16:30 (Mon-Fri)"
  },
  {
    id: "library-main",
    name: "TUT Academic Library",
    type: "library",
    coordinates: [28.095372087688617, -25.54031652982959],
    description: "Comprehensive academic library with digital resources, study areas, and research facilities.",
    facilities: ["Study Areas", "Computer Lab", "Digital Resources", "Group Study Rooms", "Printing Services"],
    hours: "07:00 - 22:00 (Mon-Thu), 07:00 - 18:00 (Fri), 08:00 - 16:00 (Sat)"
  },
  {
    id: "student-center",
    name: "Student Center",
    type: "administrative",
    coordinates: [28.095099675404228, -25.541465718566325],
    description: "Central hub for student activities, dining, and social spaces.",
    facilities: ["Cafeteria", "Student Lounge", "Meeting Rooms", "ATM", "Bookstore", "Recreation Area"],
    hours: "06:00 - 20:00 (Mon-Fri), 08:00 - 16:00 (Sat)"
  },
  {
    id: "residence-ruth",
    name: "Ruth First Hall",
    type: "residential",
    coordinates: [28.096008944237806, -25.54170530684279],
    description: "On-campus accommodation for students with modern amenities and study facilities.",
    facilities: ["Student Rooms", "Common Areas", "Study Rooms", "Laundry", "Kitchen Facilities", "Security"],
    contact: "+27 12 382 5944",
    hours: "24/7 Access for Residents"
  },
  {
    id: "cafeteria",
    name: "Campus Cafeteria",
    type: "administrative",
    coordinates: [28.095013, -25.541017],
    description: "Main dining facility offering a variety of meals and refreshments for students and staff.",
    facilities: ["Dining Area", "Food Court", "Coffee Shop", "Outdoor Seating", "Vending Machines"],
    hours: "07:00 - 19:00 (Mon-Fri), 08:00 - 15:00 (Sat)"
  },
  {
    id: "health-center",
    name: "Campus Health Clinic",
    type: "administrative",
    coordinates: [28.095082826234776, -25.542099325456384],
    description: "On-campus medical facility providing healthcare services to students and staff.",
    facilities: ["Medical Consultation", "Pharmacy", "First Aid", "Health Education", "Emergency Care"],
    contact: "+27 12 382 5933",
    hours: "08:00 - 16:00 (Mon-Fri)"
  }
];

export const getBuildingsByType = (type: Building['type']) => {
  return campusBuildings.filter(building => building.type === type);
};

export const searchBuildings = (query: string) => {
  const lowercaseQuery = query.toLowerCase();
  return campusBuildings.filter(building => 
    building.name.toLowerCase().includes(lowercaseQuery) ||
    building.description.toLowerCase().includes(lowercaseQuery) ||
    building.facilities.some(facility => facility.toLowerCase().includes(lowercaseQuery))
  );
};

// Campus center coordinates for map initialization
export const CAMPUS_CENTER: [number, number] = [28.097918, -25.541215];
export const CAMPUS_BOUNDS = {
  north: -25.5392,
  south: -25.5432,
  east: 28.1009,
  west: 28.0949
};