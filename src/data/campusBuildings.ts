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
    name: "Main Administration Building",
    type: "administrative",
    coordinates: [28.097918, -25.541215], // Campus center
    description: "Central administrative hub for TUT Soshanguve South Campus. Houses student services, registrar, and management offices.",
    facilities: ["Student Services", "Registrar Office", "Finance Department", "IT Support", "Human Resources"],
    contact: "+27 12 382 5911",
    hours: "08:00 - 16:30 (Mon-Fri)"
  },
  {
    id: "engineering-building",
    name: "Faculty of Engineering Building",
    type: "academic",
    coordinates: [28.098518, -25.540715],
    description: "Modern engineering facility with state-of-the-art laboratories and lecture halls for engineering programs.",
    facilities: ["Engineering Labs", "Computer Labs", "Lecture Halls", "Workshop", "Design Studios"],
    hours: "07:00 - 22:00 (Mon-Fri), 08:00 - 16:00 (Sat)"
  },
  {
    id: "library-main",
    name: "TUT Academic Library",
    type: "library",
    coordinates: [28.097318, -25.541715],
    description: "Comprehensive academic library with digital resources, study areas, and research facilities.",
    facilities: ["Study Areas", "Computer Lab", "Digital Resources", "Group Study Rooms", "Printing Services"],
    hours: "07:00 - 22:00 (Mon-Thu), 07:00 - 18:00 (Fri), 08:00 - 16:00 (Sat)"
  },
  {
    id: "student-center",
    name: "Student Center",
    type: "administrative",
    coordinates: [28.097718, -25.542015],
    description: "Central hub for student activities, dining, and social spaces.",
    facilities: ["Cafeteria", "Student Lounge", "Meeting Rooms", "ATM", "Bookstore", "Recreation Area"],
    hours: "06:00 - 20:00 (Mon-Fri), 08:00 - 16:00 (Sat)"
  },
  {
    id: "business-building",
    name: "Faculty of Business and Management Sciences",
    type: "academic",
    coordinates: [28.098518, -25.542415],
    description: "Business faculty building with modern classrooms and business simulation labs.",
    facilities: ["Lecture Halls", "Computer Labs", "Business Simulation Lab", "Conference Rooms", "Faculty Offices"],
    hours: "07:00 - 22:00 (Mon-Fri), 08:00 - 16:00 (Sat)"
  },
  {
    id: "science-building",
    name: "Faculty of Science Building",
    type: "academic",
    coordinates: [28.099118, -25.540915],
    description: "Science facility with specialized laboratories for physics, chemistry, and biological sciences.",
    facilities: ["Chemistry Labs", "Physics Labs", "Biology Labs", "Research Labs", "Lecture Theaters"],
    hours: "07:00 - 20:00 (Mon-Fri), 08:00 - 14:00 (Sat)"
  },
  {
    id: "sports-complex",
    name: "TUT Sports Complex",
    type: "sports",
    coordinates: [28.096918, -25.542215],
    description: "Complete sports facility with gymnasium, courts, and outdoor sports fields.",
    facilities: ["Gymnasium", "Basketball Courts", "Tennis Courts", "Soccer Field", "Athletics Track", "Changing Rooms"],
    hours: "06:00 - 21:00 (Mon-Fri), 07:00 - 18:00 (Weekends)"
  },
  {
    id: "residence-a",
    name: "Student Residence Block A",
    type: "residential",
    coordinates: [28.096418, -25.540715],
    description: "On-campus accommodation for students with modern amenities and study facilities.",
    facilities: ["Student Rooms", "Common Areas", "Study Rooms", "Laundry", "Kitchen Facilities", "Security"],
    contact: "+27 12 382 5944",
    hours: "24/7 Access for Residents"
  },
  {
    id: "residence-b",
    name: "Student Residence Block B",
    type: "residential",
    coordinates: [28.096718, -25.541215],
    description: "Additional residential facility providing comfortable accommodation for TUT students.",
    facilities: ["Student Rooms", "Recreation Room", "Study Areas", "Dining Hall", "WiFi Access"],
    contact: "+27 12 382 5944",
    hours: "24/7 Access for Residents"
  },
  {
    id: "health-center",
    name: "Campus Health Center",
    type: "administrative",
    coordinates: [28.097718, -25.542715],
    description: "On-campus medical facility providing healthcare services to students and staff.",
    facilities: ["Medical Consultation", "Pharmacy", "First Aid", "Health Education", "Emergency Care"],
    contact: "+27 12 382 5933",
    hours: "08:00 - 16:00 (Mon-Fri)"
  },
  {
    id: "ict-building",
    name: "ICT Center",
    type: "academic",
    coordinates: [28.099418, -25.541715],
    description: "Information and Communication Technology center with modern computer labs and networking facilities.",
    facilities: ["Computer Labs", "Server Room", "Training Centers", "Software Development Lab", "Network Operations"],
    hours: "07:00 - 22:00 (Mon-Fri), 08:00 - 16:00 (Sat)"
  },
  {
    id: "arts-building",
    name: "Faculty of Arts and Design",
    type: "academic",
    coordinates: [28.098118, -25.540215],
    description: "Creative arts facility with studios, exhibition spaces, and multimedia laboratories.",
    facilities: ["Art Studios", "Design Labs", "Exhibition Gallery", "Photography Lab", "Digital Media Center"],
    hours: "07:00 - 22:00 (Mon-Fri), 08:00 - 16:00 (Sat)"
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