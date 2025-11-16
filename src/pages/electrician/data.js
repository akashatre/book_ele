import { ClipboardList, Calendar, MessageSquare } from "lucide-react";
export const stats = [
  {
    label: "Pending Requests",
    value: 4,
    icon: ClipboardList,
    color: "bg-[#6D94C5]",
  },
  {
    label: "Today's Jobs",
    value: 2,
    icon: Calendar,
    color: "bg-[#345B87]",
  },
  {
    label: "Messages",
    value: 5,
    icon: MessageSquare,
    color: "bg-[#6D94C5]",
  },
];

export const upcomingJobs = [
  {
    name: "Rohan Patil",
    problem: "Switchboard Issue",
    time: "10:30 AM",
    location: "Pune, MH",
  },
  {
    name: "Sneha Desai",
    problem: "Fan Repair",
    time: "02:00 PM",
    location: "Nashik, MH",
  },
];

export const initialRequests = [
  {
    id: 1,
    clientName: "Amit Sharma",
    phone: "9876543210",
    issue: "Fan Not Working",
    time: "Today, 11:00 AM",
    location: "Pune, MH",
    status: "pending",
  },
  {
    id: 2,
    clientName: "Priya Patil",
    phone: "9090909090",
    issue: "Switchboard Burning Smell",
    time: "Today, 4:00 PM",
    location: "Nashik, MH",
    status: "pending",
  },
  {
    id: 3,
    clientName: "Rahul Desai",
    phone: "9988776655",
    issue: "AC Not Cooling",
    time: "Tomorrow, 9:00 AM",
    location: "Mumbai, MH",
    status: "accepted",
  },
];

export const mockMessages = {
  1: [
    { id: 1, sender: "client", text: "Hi, I need help with my fan." },
    { id: 2, sender: "electrician", text: "Sure! What seems to be the issue?" },
    { id: 3, sender: "client", text: "It makes noise and rotates slowly." },
  ],
  2: [
    { id: 4, sender: "client", text: "Is 4:30 PM on Friday confirmed?" },
    {
      id: 5,
      sender: "electrician",
      text: "Yes, 4:30 PM on Friday is confirmed. I'll be there.",
    },
    { id: 6, sender: "client", text: "Okay, thank you! See you then." },
  ],
  3: [
    {
      id: 7,
      sender: "client",
      text: "Hi, you're scheduled for today at 2:00 PM.",
    },
    { id: 8, sender: "client", text: "Can you also check the main panel?" },
  ],
};

export const mockChats = [
  {
    id: 1,
    clientName: "Mahesh (Client)",
    avatar: "https://i.pravatar.cc/51",
    status: "Online",
    lastMessage: "It makes noise and rotates slowly.",
    lastMessageTime: "10:30 AM",
  },
  {
    id: 2,
    clientName: "Priyanka S.",
    avatar: "https://i.pravatar.cc/52",
    status: "Offline",
    lastMessage: "Okay, thank you! See you then.",
    lastMessageTime: "Yesterday",
  },
  {
    id: 3,
    clientName: "Rohan K.",
    avatar: "https://i.pravatar.cc/53",
    status: "Online",
    lastMessage: "Can you also check the main panel?",
    lastMessageTime: "10:25 AM",
  },
];

export const mockProfileData = {
  fullName: "Rahul Electrician",
  email: "rahul@example.com",
  phone: "9876543210",
  speciality: "Wiring & Installation",
  experience: "4 Years",
  hourlyRate: "250",
  city: "Pune",
  state: "Maharashtra",
  pincode: "411001",
  profileImage: "https://i.pravatar.cc/150",
};
