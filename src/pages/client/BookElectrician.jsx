import React, { useState } from "react";
// import { useParams, useNavigate, Link } from "react-router-dom"; // FIX: Commented out for preview
import toast, { Toaster } from "react-hot-toast";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Calendar,
  Clock,
  MapPin,
  Star,
  Briefcase,
  ClipboardList,
} from "lucide-react";
import { mockElectricians } from "./data.js";
import {
  containerVariants,
  itemVariants,
  cardHover,
} from "../../components/common/Animation";
import { FormInput } from "../../components/common/FormInput.jsx";
import { FormTextarea } from "../../components/common/FormTextarea.jsx";
const BookElectrician = () => {
  
  const id = 1; // Mock ID for preview
  const navigate = (path) => console.log(`Mock navigate to: ${path}`);


  // Find the electrician from mock data.
  const electrician = mockElectricians.find(e => e.id === parseInt(id));

  const [booking, setBooking] = useState({
    date: "",
    time: "",
    address: "",
    notes: ""
  });

  const handleChange = (key, value) => {
    setBooking({ ...booking, [key]: value });
  };

  // Booking Function
  const handleConfirmBooking = () => {
    if (!booking.date || !booking.time || !booking.address) {
      toast.error("Please fill all required fields (Date, Time, Address)");
      return;
    }

    // 1. Create the new booking object
    const newBooking = {
      id: Date.now(), // Unique ID
      electrician: electrician.name,
      date: new Date(booking.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }), // Format the date
      time: new Date(`1970-01-01T${booking.time}`).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true }), // Format the time
      location: booking.address,
      status: "Booked", // Set initial status
      price: electrician.price,
    };

    // 2. Simulate saving to a "database" (localStorage)
    // We get existing bookings, add the new one, and save back
    const existingBookings = JSON.parse(localStorage.getItem("mockBookings") || "[]");
    localStorage.setItem("mockBookings", JSON.stringify([newBooking, ...existingBookings]));

    console.log("Booking Confirmed & Saved:", newBooking);
    toast.success("Electrician booked successfully!");

    // 3. Redirect to My Bookings page
    navigate("/client/bookings");
  };

  if (!electrician) {
    return (
      <div className="min-h-screen bg-[#F5EFE6] p-10 text-center">
        <h2 className="text-2xl font-bold text-[#345B87]">Electrician Not Found</h2>
        <p className="text-[#4C5A69] mt-2">We couldn't find the electrician you're looking for.</p>
        <Link to="/client/search" className="mt-4 inline-block px-5 py-2.5 bg-[#6D94C5] text-white rounded-lg text-sm shadow hover:bg-[#345B87] transition">
          Back to Search
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5EFE6] p-5 md:p-10 font-sans">
      <Toaster position="top-center" />

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-3xl font-bold text-[#345B87]">Book Electrician</h2>
        <p className="text-lg text-[#4C5A69] mt-1">Confirm your appointment details.</p>
      </motion.div>

      {/* Electrician Summary Card */}
      <motion.div
        className="bg-white rounded-xl p-5 border border-[#CBDCEB] mt-6 shadow-lg flex flex-col sm:flex-row sm:items-center sm:justify-between"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        whileHover={cardHover}
      >
        <div className="flex items-center mb-4 sm:mb-0">
          <img 
            src={`https://placehold.co/100x100/E8DFCA/345B87?text=${electrician.name.split(' ').map(n => n[0]).join('')}`} 
            alt="Electrician"
            className="w-16 h-16 rounded-full border-2 border-[#6D94C5] mr-4"
          />
          <div>
            <h3 className="text-xl font-bold text-[#345B87]">{electrician.name}</h3>
            <p className="text-sm text-[#4C5A69]">{electrician.specialities.join(", ")}</p>
            <div className="flex items-center gap-1 mt-1">
              <Star size={18} className="text-yellow-400" fill="currentColor" strokeWidth={0} />
              <span className="text-sm text-[#4C5A69] font-medium">{electrician.rating} Rating</span>
            </div>
          </div>
        </div>
        <div className="sm:text-right">
          <p className="text-[#345B87] font-bold text-2xl">₹{electrician.price}/hr</p>
        </div>
      </motion.div>

      {/* Booking Form */}
      <motion.div 
        className="bg-white rounded-xl p-5 border border-[#CBDCEB] mt-6 shadow-lg space-y-5"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.2 }}
      >
        <motion.div variants={itemVariants}>
          <label className="block text-sm font-medium text-[#345B87] mb-1">Select Date</label>
          <FormInput
            icon={Calendar}
            type="date"
            value={booking.date}
            onChange={(e) => handleChange("date", e.target.value)}
          />
        </motion.div>

        <motion.div variants={itemVariants}>
          <label className="block text-sm font-medium text-[#345B87] mb-1">Select Time</label>
          <FormInput
            icon={Clock}
            type="time"
            value={booking.time}
            onChange={(e) => handleChange("time", e.target.value)}
          />
        </motion.div>

        <motion.div variants={itemVariants}>
          <label className="block text-sm font-medium text-[#345B87] mb-1">Service Location</label>
          <FormInput
            icon={MapPin}
            type="text"
            placeholder="Enter your full address"
            value={booking.address}
            onChange={(e) => handleChange("address", e.target.value)}
          />
        </motion.div>

        <motion.div variants={itemVariants}>
          <label className="block text-sm font-medium text-[#345B87] mb-1">Additional Notes (Optional)</label>
          <FormTextarea
            icon={ClipboardList}
            placeholder="e.g. 'The doorbell is broken, please call on arrival.'"
            value={booking.notes}
            onChange={(e) => handleChange("notes", e.target.value)}
          />
        </motion.div>

        <motion.div variants={itemVariants} className="pt-2">
          <motion.button
            onClick={handleConfirmBooking}
            className="w-full bg-[#345B87] text-white py-3.5 rounded-lg font-semibold hover:bg-[#2a4a6e] transition shadow-lg"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            Confirm Booking
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default BookElectrician;
