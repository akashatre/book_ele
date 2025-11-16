import { Link } from "react-router-dom";
import {
  ClipboardList,
  MessageSquare,
  Calendar,
  User,
  MapPin,
} from "lucide-react";
import { stats, upcomingJobs } from "./data.js";
import { motion } from "framer-motion";
import {
  containerVariants,
  itemVariants,
  cardHover,
  actionHover,
} from "../../components/common/Animation.jsx";

const ElectricianDashboard = () => {
  return (
    <div className="min-h-screen bg-[#F5EFE6] p-5 md:p-10 font-sans">
      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-[#345B87]">
          Electrician Dashboard
        </h1>
        <p className="text-[#4C5A69] text-lg mt-1">
          Welcome back, manage your jobs and profile here.
        </p>
      </motion.div>

      {/* STATS CARDS */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-3 gap-6 my-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {stats.map((item, index) => (
          <motion.div
            key={index}
            className={`p-6 rounded-2xl shadow-lg text-white flex items-center gap-5 ${item.color}`}
            variants={itemVariants}
            whileHover={cardHover}
          >
            <item.icon size={36} className="opacity-80" />
            <div>
              <p className="text-sm opacity-90">{item.label}</p>
              <h3 className="text-3xl font-bold">{item.value}</h3>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* MAIN CONTENT (Jobs & Links) */}
      <motion.div
        className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* UPCOMING JOBS */}
        <motion.div
          className="bg-white border border-[#CBDCEB] rounded-2xl shadow-lg p-6 lg:col-span-2"
          variants={itemVariants}
        >
          <h3 className="text-2xl font-bold text-[#345B87] mb-5">
            Today's Scheduled Jobs
          </h3>

          <motion.div className="space-y-4" variants={containerVariants}>
            {upcomingJobs.length > 0 ? (
              upcomingJobs.map((job, idx) => (
                <motion.div
                  key={idx}
                  className="p-4 bg-[#F5EFE6]/60 rounded-xl flex flex-col sm:flex-row justify-between sm:items-center border border-[#CBDCEB] transition-colors hover:bg-[#E8DFCA]"
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                >
                  <div>
                    <p className="font-semibold text-lg text-[#345B87]">
                      {job.name}
                    </p>
                    <p className="text-sm text-[#4C5A69]">{job.problem}</p>
                    <p className="flex items-center gap-1 text-sm text-[#345B87] mt-1">
                      <MapPin size={14} className="flex-shrink-0" />
                      {job.location}
                    </p>
                  </div>
                  <div className="mt-2 sm:mt-0 sm:text-right">
                    <p className="text-sm font-semibold text-[#6D94C5]">
                      {job.time}
                    </p>
                  </div>
                </motion.div>
              ))
            ) : (
              <motion.p variants={itemVariants} className="text-[#4C5A69]">
                No jobs scheduled for today.
              </motion.p>
            )}
          </motion.div>
        </motion.div>

        {/* QUICK LINKS */}
        <motion.div className="space-y-6" variants={containerVariants}>
          <h3 className="text-2xl font-bold text-[#345B87] lg:mt-0">
            Quick Links
          </h3>
          <motion.div
            variants={itemVariants}
            whileHover={actionHover}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              to="/electrician/bookings"
              className="bg-white border border-[#CBDCEB] p-6 rounded-2xl shadow-lg hover:bg-[#E8DFCA] transition text-center flex flex-col items-center"
            >
              <ClipboardList className="mx-auto text-[#345B87]" size={32} />
              <p className="mt-2 font-semibold text-lg text-[#345B87]">
                Booking Requests
              </p>
            </Link>
          </motion.div>

          <motion.div
            variants={itemVariants}
            whileHover={actionHover}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              to="/electrician/chat"
              className="bg-white border border-[#CBDCEB] p-6 rounded-2xl shadow-lg hover:bg-[#E8DFCA] transition text-center flex flex-col items-center"
            >
              <MessageSquare className="mx-auto text-[#345B87]" size={32} />
              <p className="mt-2 font-semibold text-lg text-[#345B87]">
                Chat with Clients
              </p>
            </Link>
          </motion.div>

          <motion.div
            variants={itemVariants}
            whileHover={actionHover}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              to="/electrician/profile"
              className="bg-white border border-[#CBDCEB] p-6 rounded-2xl shadow-lg hover:bg-[#E8DFCA] transition text-center flex flex-col items-center"
            >
              <User className="mx-auto text-[#345B87]" size={32} />
              <p className="mt-2 font-semibold text-lg text-[#345B87]">
                Manage Profile
              </p>
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};
export default ElectricianDashboard;
