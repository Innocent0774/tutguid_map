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
  },
  {
    id: "gymnasium",
    name: "Gymnasium",
    type: "sports",
    coordinates: [28.09571658346241, -25.541342294115843],
    description: "Campus gymnasium with modern fitness equipment and sports facilities.",
    facilities: ["Fitness Equipment", "Sports Courts", "Changing Rooms", "Lockers"],
    hours: "06:00 - 21:00 (Mon-Fri), 08:00 - 18:00 (Sat-Sun)"
  },
  {
    id: "w1",
    name: "W1",
    type: "academic",
    coordinates: [28.095344459581998, -25.542665062712796],
    description: "Academic building housing classrooms and lecture halls.",
    facilities: ["Lecture Halls", "Classrooms", "Study Areas"],
    hours: "07:00 - 20:00 (Mon-Fri)"
  },
  {
    id: "w2",
    name: "W2",
    type: "academic",
    coordinates: [28.095100869913892, -25.5424737705579],
    description: "Academic building with classrooms and laboratories.",
    facilities: ["Classrooms", "Laboratories", "Tutorial Rooms"],
    hours: "07:00 - 20:00 (Mon-Fri)"
  },
  {
    id: "w3",
    name: "W3",
    type: "academic",
    coordinates: [28.094947498641385, -25.54273832345725],
    description: "Academic building for specialized learning.",
    facilities: ["Classrooms", "Computer Labs", "Study Areas"],
    hours: "07:00 - 20:00 (Mon-Fri)"
  },
  {
    id: "w4",
    name: "W4",
    type: "academic",
    coordinates: [28.095466254416053, -25.543141256751525],
    description: "Academic building with modern facilities.",
    facilities: ["Lecture Halls", "Classrooms", "Seminar Rooms"],
    hours: "07:00 - 20:00 (Mon-Fri)"
  },
  {
    id: "building-10",
    name: "Building 10",
    type: "academic",
    coordinates: [28.095708267398646, -25.540013319012207],
    description: "Academic building with teaching facilities.",
    facilities: ["Classrooms", "Lecture Halls", "Staff Offices"],
    hours: "07:00 - 20:00 (Mon-Fri)"
  },
  {
    id: "building-5",
    name: "Building 5",
    type: "academic",
    coordinates: [28.09605587328302, -25.5406371266896],
    description: "Academic building for lectures and tutorials.",
    facilities: ["Lecture Rooms", "Tutorial Rooms", "Faculty Offices"],
    hours: "07:00 - 20:00 (Mon-Fri)"
  },
  {
    id: "pool-area",
    name: "Pool Area",
    type: "sports",
    coordinates: [28.094475862683556, -25.54144273312189],
    description: "Campus swimming pool and aquatic sports facility.",
    facilities: ["Swimming Pool", "Changing Rooms", "Lockers", "Poolside Area"],
    hours: "06:00 - 19:00 (Mon-Fri), 08:00 - 17:00 (Sat-Sun)"
  },
  {
    id: "student-town-admin",
    name: "Student Town Res Admin",
    type: "residential",
    coordinates: [28.095441344174198, -25.54345210349272],
    description: "Student Town residence administrative office.",
    facilities: ["Residence Office", "Reception", "Student Support"],
    contact: "+27 12 382 5944",
    hours: "08:00 - 17:00 (Mon-Fri)"
  },
  {
    id: "student-town-block-a",
    name: "Student Town Block A",
    type: "residential",
    coordinates: [28.095378727804786, -25.54422820573052],
    description: "Student Town residence accommodation block.",
    facilities: ["Student Rooms", "Common Areas", "Study Rooms", "Kitchen Facilities"],
    hours: "24/7 Access for Residents"
  },
  {
    id: "student-town-block-b",
    name: "Student Town Block B",
    type: "residential",
    coordinates: [28.09489056577614, -25.54387125073618],
    description: "Student Town residence accommodation block.",
    facilities: ["Student Rooms", "Common Areas", "Study Rooms", "Kitchen Facilities"],
    hours: "24/7 Access for Residents"
  },
  {
    id: "student-town-block-c",
    name: "Student Town Block C",
    type: "residential",
    coordinates: [28.095502109416422, -25.543884560941496],
    description: "Student Town residence accommodation block.",
    facilities: ["Student Rooms", "Common Areas", "Study Rooms", "Kitchen Facilities"],
    hours: "24/7 Access for Residents"
  },
  {
    id: "student-town-block-d",
    name: "Student Town Block D",
    type: "residential",
    coordinates: [28.095090390340612, -25.54352779743577],
    description: "Student Town residence accommodation block.",
    facilities: ["Student Rooms", "Common Areas", "Study Rooms", "Kitchen Facilities"],
    hours: "24/7 Access for Residents"
  },
  {
    id: "student-town-block-e",
    name: "Student Town Block E",
    type: "residential",
    coordinates: [28.094777912997003, -25.543089768591297],
    description: "Student Town residence accommodation block.",
    facilities: ["Student Rooms", "Common Areas", "Study Rooms", "Kitchen Facilities"],
    hours: "24/7 Access for Residents"
  },
  {
    id: "netball-court",
    name: "Netball Court",
    type: "sports",
    coordinates: [28.09608247427501, -25.543551392240794],
    description: "Outdoor netball courts for sports and recreation.",
    facilities: ["Netball Courts", "Seating Area", "Sports Equipment Storage"],
    hours: "06:00 - 20:00 (Mon-Sun)"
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