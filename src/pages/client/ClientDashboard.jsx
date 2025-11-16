import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, Calendar, MessageCircle, Star, User } from "lucide-react";
import { mockDashboardStats, mockUser, mockElectricians } from "./data";
import { useNavigate } from "react-router-dom";
import { containerVariants, itemVariants, cardHover, actionHover } from "../../components/common/Animation";
// --- Animation Variants ---


const ClientDashboard = () => {
  // const navigate = useNavigate(); // FIX: This causes a crash outside a Router
  // Use a mock function for the preview environment
  const navigate = useNavigate();


  // Filter electricians based on the mockUser's location
  const recommendedElectricians = mockElectricians.filter(
    (e) => e.location === mockUser.location
  );

  const handleProfileClick = () => {
    // This will navigate to the client's profile page
    navigate('/client/profile'); 
  };

  return (
    <div className="min-h-screen bg-[#F5EFE6] p-5 md:p-10 font-sans">
      
      {/* HEADER */}
      <motion.div 
        className="flex justify-between items-center mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <h2 className="text-3xl font-bold text-[#345B87]">
            {/* Use mock data for name */}
            Welcome back, {mockUser.name}
          </h2>
          <p className="text-[#4C5A69]">Here's your dashboard overview.</p>
        </div>
        <motion.div
          className="flex items-center gap-3 p-3 bg-white border border-[#CBDCEB] rounded-xl shadow-lg cursor-pointer"
          whileHover={{ scale: 1.05 }}
          onClick={handleProfileClick} // Make profile button functional
        >
          <User className="text-[#345B87]" />
          <span className="text-[#345B87] font-medium hidden sm:block">My Profile</span>
        </motion.div>
      </motion.div>

      {/* OVERVIEW CARDS */}
      <motion.div 
        className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div 
          className="bg-white border border-[#CBDCEB] rounded-xl p-6 shadow-lg"
          variants={itemVariants}
          whileHover={cardHover}
        >
          <p className="text-[#4C5A69]">Total Bookings</p>
          {/* Use mock data */}
          <h3 className="text-4xl font-bold text-[#345B87] mt-1">
            {mockDashboardStats.totalBookings}
          </h3>
        </motion.div>

        <motion.div 
          className="bg-white border border-[#CBDCEB] rounded-xl p-6 shadow-lg"
          variants={itemVariants}
          whileHover={cardHover}
        >
          <p className="text-[#4C5A69]">Upcoming Booking</p>
          {/* Use mock data */}
          <h3 className="text-2xl font-semibold text-[#345B87] mt-1">
            {mockDashboardStats.upcomingBooking}
          </h3>
        </motion.div>

        <motion.div 
          className="bg-white border border-[#CBDCEB] rounded-xl p-6 shadow-lg"
          variants={itemVariants}
          whileHover={cardHover}
        >
          <p className="text-[#4C5A69]">Unread Messages</p>
          {/* Use mock data */}
          <h3 className="text-4xl font-bold text-[#345B87] mt-1">
            {mockDashboardStats.unreadMessages}
          </h3>
        </motion.div>
      </motion.div>

      {/* QUICK ACTIONS */}
      <h3 className="text-2xl font-semibold text-[#345B87] mt-12 mb-4">
        Quick Actions
      </h3>

      <motion.div 
        className="grid grid-cols-2 sm:grid-cols-3 gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div
          variants={itemVariants}
          whileHover={actionHover}
          whileTap={{ scale: 0.95 }}
        >
          <Link
            to="/client/search"
            className="bg-white border border-[#CBDCEB] rounded-xl p-6 flex flex-col items-center shadow-lg transition"
          >
            <Search color="#345B87" size={32} />
            <span className="text-[#345B87] font-medium mt-3 text-lg">Find Electrician</span>
          </Link>
        </motion.div>

        <motion.div
          variants={itemVariants}
          whileHover={actionHover}
          whileTap={{ scale: 0.95 }}
        >
          <Link
            to="/client/bookings"
            className="bg-white border border-[#CBDCEB] rounded-xl p-6 flex flex-col items-center shadow-lg transition"
          >
            <Calendar color="#345B87" size={32} />
            <span className="text-[#345B87] font-medium mt-3 text-lg">My Bookings</span>
          </Link>
        </motion.div>

        <motion.div
          variants={itemVariants}
          whileHover={actionHover}
          whileTap={{ scale: 0.95 }}
        >
          <Link
            to="/client/chat"
            className="bg-white border border-[#CBDCEB] rounded-xl p-6 flex flex-col items-center shadow-lg transition"
          >
            <MessageCircle color="#345B87" size={32} />
            <span className="text-[#345B87] font-medium mt-3 text-lg">Chat</span>
          </Link>
        </motion.div>
      </motion.div>

      {/* RECOMMENDED ELECTRICIANS */}
      <h3 className="text-2xl font-semibold text-[#345B87] mt-12 mb-4">
        {/* Use mock data for location */}
        Recommended For You (in {mockUser.location.split(',')[0]})
      </h3>

      <motion.div 
        className="grid grid-cols-1 sm:grid-cols-2 gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {recommendedElectricians.length > 0 ? (
          recommendedElectricians.map((item) => (
            <motion.div
              key={item.id}
              className="bg-white border border-[#CBDCEB] rounded-xl p-5 shadow-lg flex flex-col sm:flex-row sm:items-center sm:justify-between"
              variants={itemVariants}
              whileHover={cardHover}
            >
              <div className="flex items-center mb-4 sm:mb-0">
                <img 
                  src={`https://placehold.co/100x100/E8DFCA/345B87?text=${item.name.split(' ').map(n => n[0]).join('')}`} 
                  alt="Electrician"
                  className="w-16 h-16 rounded-full border-2 border-[#6D94C5] mr-4"
                />
                <div>
                  <h4 className="text-lg font-semibold text-[#345B87]">
                    {item.name}
                  </h4>
                  <p className="text-sm text-[#4C5A69]">{item.expertise}</p>

                  <div className="flex items-center gap-1 mt-1">
                    <Star size={18} className="text-yellow-400" fill="currentColor" strokeWidth={0} />
                    <span className="text-sm text-[#4C5A69] font-medium">{item.rating}</span>
                  </div>
                </div>
              </div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto"
              >
                <motion.button
                    onClick={() => navigate(`/client/book/${item.id}`)}
                    className="mt-3 px-6 py-2.5 bg-[#6D94C5] text-white rounded-lg text-sm shadow hover:bg-[#345B87] transition font-semibold"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Book Now
                  </motion.button>
              </motion.div>
            </motion.div>
          ))
        ) : (
          <motion.div
            className="col-span-1 sm:col-span-2 bg-white border border-[#CBDCEB] rounded-xl p-8 text-center"
            variants={itemVariants}
          >
            <h4 className="text-lg font-semibold text-[#345B87]">No recommendations found</h4>
            <p className="text-[#4C5A69] mt-1">We couldn't find any recommended electricians in your specific area right now.</p>
            <Link
                to="/client/search"
                className="mt-4 inline-block px-5 py-2.5 bg-[#6D94C5] text-white rounded-lg text-sm shadow hover:bg-[#345B87] transition"
              >
                Search All Electricians
              </Link>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default ClientDashboard;