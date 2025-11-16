import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, MapPin, MessageSquare, Star, X } from "lucide-react";
import RatingModal from "../../components/common/Rating";
import { initialUpcoming, initialCompleted } from "./data";
import { containerVariants, itemVariants, cardHover } from "../../components/common/Animation";  




const ClientBookings = () => {
  const [tab, setTab] = useState("upcoming");
  const [upcoming, setUpcoming] = useState(initialUpcoming);
  const [completed, setCompleted] = useState(initialCompleted);
  const [cancelled, setCancelled] = useState([]);
  
  const [isRatingModalOpen, setIsRatingModalOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  
  const navigate = (path) => {
    console.log(`(Mock navigation) Would navigate to: ${path}`);
  };


  const getStatusBadge = (status) => {
    switch (status) {
      case "Confirmed":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Completed":
        return "bg-green-100 text-green-800 border-green-200";
      case "Cancelled":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const handleCancelBooking = (bookingId) => {
    const bookingToCancel = upcoming.find(b => b.id === bookingId);
    if (!bookingToCancel) return;
    
    setUpcoming(upcoming.filter(b => b.id !== bookingId));
    setCancelled([{ ...bookingToCancel, status: 'Cancelled' }, ...cancelled]);
    
    // In a real app, you'd call:
    // await bookingApi.cancel(bookingId);
    // toast.success("Booking cancelled!");
    console.log("Cancelled booking:", bookingId);
  };

  const handleChat = (bookingId) => {
    // In a real app, this would navigate to the chat room for this booking
    navigate(`/client/chat/${bookingId}`);
    // console.log("Navigating to chat for booking:", bookingId); 
  };

  const handleOpenRatingModal = (booking) => {
    setSelectedBooking(booking);
    setIsRatingModalOpen(true);
  };

  const handleCloseRatingModal = () => {
    setIsRatingModalOpen(false);
    setSelectedBooking(null);
  };

  const handleSubmitRating = (bookingId, rating) => {
    // In a real app, you'd call:
    // await bookingApi.rate(bookingId, { rating });
    // toast.success("Rating submitted!");
    console.log(`Submitted rating of ${rating} for booking ${bookingId}`);
    // Optionally, update the UI to show "Rated"
  };

  const bookingsToShow = 
    tab === 'upcoming' ? upcoming :
    tab === 'completed' ? completed :
    cancelled;

  return (
    <div className="min-h-screen bg-[#F5EFE6] p-5 md:p-10 font-sans">
    
      {/* PAGE HEADER */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-3xl font-bold text-[#345B87]">My Bookings</h2>
        <p className="text-lg text-[#4C5A69] mt-1">Manage all your electrician appointments.</p>
      </motion.div>

      {/* TABS */}
      <div className="flex gap-4 md:gap-6 mt-6 border-b border-[#CBDCEB]">
        <button
          onClick={() => setTab("upcoming")}
          className={`relative py-3 px-2 font-semibold transition-colors ${
            tab === "upcoming"
              ? "text-[#345B87]"
              : "text-[#6D94C5] hover:text-[#345B87]"
          }`}
        >
          Upcoming
          {tab === "upcoming" && (
            <motion.div 
              className="absolute bottom-0 left-0 right-0 h-1 bg-[#345B87]" 
              layoutId="underline"
            />
          )}
        </button>

        <button
          onClick={() => setTab("completed")}
          className={`relative py-3 px-2 font-semibold transition-colors ${
            tab === "completed"
              ? "text-[#345B87]"
              : "text-[#6D94C5] hover:text-[#345B87]"
          }`}
        >
          Completed
          {tab === "completed" && (
            <motion.div 
              className="absolute bottom-0 left-0 right-0 h-1 bg-[#345B87]" 
              layoutId="underline" 
            />
          )}
        </button>
        
        <button
          onClick={() => setTab("cancelled")}
          className={`relative py-3 px-2 font-semibold transition-colors ${
            tab === "cancelled"
              ? "text-[#345B87]"
              : "text-[#6D94C5] hover:text-[#345B87]"
          }`}
        >
          Cancelled
          {tab === "cancelled" && (
            <motion.div 
              className="absolute bottom-0 left-0 right-0 h-1 bg-[#345B87]" 
              layoutId="underline" 
            />
          )}
        </button>
      </div>

      {/* BOOKINGS LIST */}
      <motion.div 
        className="mt-6 space-y-5"
        key={tab} // This tells framer-motion to re-run animations when tab changes
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <AnimatePresence mode="wait">
          {bookingsToShow.map((item) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              exit="exit"
              className="bg-white shadow-lg border border-[#CBDCEB] rounded-xl p-5"
              whileHover={cardHover}
            >
              <div className="flex flex-col sm:flex-row justify-between items-start">
                
                {/* LEFT SIDE */}
                <div className="flex items-center">
                   <img 
                    src={`https://placehold.co/100x100/E8DFCA/345B87?text=${item.electrician.charAt(0)}`} 
                    alt="Electrician"
                    className="w-16 h-16 rounded-full border-2 border-[#6D94C5] mr-4 hidden sm:block"
                  />
                  <div>
                    <h3 className="text-xl font-bold text-[#345B87]">
                      {item.electrician}
                    </h3>

                    <div className="flex items-center gap-2 mt-2 text-sm text-[#4C5A69]">
                      <Calendar size={18} className="text-[#6D94C5]" />
                      {item.date}
                    </div>

                    <div className="flex items-center gap-2 mt-1 text-sm text-[#4C5A69]">
                      <Clock size={18} className="text-[#6D94C5]" />
                      {item.time}
                    </div>

                    <div className="flex items-center gap-2 mt-1 text-sm text-[#4C5A69]">
                      <MapPin size={18} className="text-[#6D94C5]" />
                      {item.location}
                    </div>
                  </div>
                </div>

                {/* RIGHT SIDE */}
                <div className="text-left sm:text-right mt-4 sm:mt-0">
                  <span className={`px-3 py-1 text-xs font-medium rounded-full border ${getStatusBadge(item.status)}`}>
                    {item.status}
                  </span>

                  <p className="text-2xl font-bold text-[#345B87] mt-3">₹{item.price}</p>
                </div>
              </div>

              {/* BUTTONS */}
              {tab === "upcoming" && (
                <div className="flex flex-col sm:flex-row gap-3 mt-5 pt-4 border-t border-[#CBDCEB]">
                  <motion.button 
                    onClick={() => handleCancelBooking(item.id)}
                    className="flex-1 py-2.5 bg-[#CBDCEB] text-[#345B87] rounded-lg text-sm font-semibold hover:bg-[#E8DFCA] transition"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Cancel Booking
                  </motion.button>

                  <motion.button 
                    onClick={() => handleChat(item.id)}
                    className="flex-1 py-2.5 bg-[#6D94C5] text-white rounded-lg text-sm font-semibold hover:bg-[#345B87] transition flex items-center justify-center gap-2"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <MessageSquare size={16} />
                    Chat with Electrician
                  </motion.button>
                </div>
              )}
              
              {tab === "completed" && (
                <motion.button 
                  onClick={() => handleOpenRatingModal(item)}
                  className="mt-5 w-full py-2.5 bg-[#6D94C5] text-white rounded-lg font-semibold text-sm hover:bg-[#345B87] transition flex justify-center gap-2"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Star size={16} className="text-yellow-400" fill="currentColor" />
                  Rate Electrician
                </motion.button>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
        
        {bookingsToShow.length === 0 && (
            <motion.div variants={itemVariants} className="text-center text-[#4C5A69] py-10">
                <p>No {tab} bookings found.</p>
            </motion.div>
        )}
      </motion.div>
      
      {/* Rating Modal */}
      <AnimatePresence>
        {isRatingModalOpen && (
          <RatingModal 
            booking={selectedBooking} 
            onClose={handleCloseRatingModal}
            onSubmit={handleSubmitRating}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default ClientBookings;