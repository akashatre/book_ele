// --- Mock Data as Initial State ---
export const initialUpcoming = [
  {
    id: 1,
    electrician: "Rohan Electricals",
    date: "12 Feb 2025",
    time: "2:00 PM – 4:00 PM",
    location: "Pune, Maharashtra",
    status: "Confirmed",
    price: 300,
  },
  {
    id: 2,
    electrician: "Priya Electric Co.",
    date: "15 Feb 2025",
    time: "10:00 AM – 11:00 AM",
    location: "Pune, Maharashtra",
    status: "Confirmed",
    price: 250,
  },
];

export const initialCompleted = [
  {
    id: 3,
    electrician: "Sameer Electrician",
    date: "05 Feb 2025",
    time: "Completed",
    location: "Mumbai, Maharashtra",
    status: "Completed",
    price: 450,
  },
];
export const mockElectricians = [
  {
    id: 1,
    name: "Rohan Electricals",
    rating: 4.7,
    experience: 5,
    location: "Pune, Maharashtra",
    specialities: ["Wiring", "Repair", "AC Service"],
    price: 250,
  },
  {
    id: 2,
    name: "Priya Electric Co.",
    rating: 4.9,
    experience: 3,
    location: "Mumbai, Maharashtra",
    specialities: ["Lighting Setup", "Appliance Repair"],
    price: 350,
  },
  {
    id: 3,
    name: "Sameer Electrician",
    rating: 4.5,
    experience: 1,
    location: "Pune, Maharashtra",
    specialities: ["Wiring"],
    price: 150,
  },
  {
    id: 4,
    name: "Vikram's Power",
    rating: 4.8,
    experience: 10,
    location: "Nagpur, Maharashtra",
    specialities: [
      "Wiring",
      "Lighting Setup",
      "AC Service",
      "Appliance Repair",
    ],
    price: 650,
  },
];


// --- Mock Data ---
// This data would come from your API / context
export const mockUser = {
  name: "Priyanka", // Changed from "User"
  location: "Pune, Maharashtra" 
};

export const mockDashboardStats = {
  totalBookings: 12,
  upcomingBooking: "Tomorrow • 4:00 PM",
  unreadMessages: 3,
};