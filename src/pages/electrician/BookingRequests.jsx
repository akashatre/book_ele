import { MapPin, Phone, Clock, CheckCircle, XCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { toast, Toaster } from "react-hot-toast";
import { initialRequests } from "./data";
import { cardHover, containerVariants, itemVariants } from "../../components/common/Animation"

const BookingRequests = () => {
  // Separate states for each list
  const [pending, setPending] = useState(initialRequests.filter(r => r.status === 'pending'));
  const [accepted, setAccepted] = useState(initialRequests.filter(r => r.status === 'accepted'));
  const [rejected, setRejected] = useState([]); // New state for rejected
  
  const [tab, setTab] = useState("pending");

  // --- Functional Handlers ---
  const handleAccept = (id) => {
    const reqToAccept = pending.find(r => r.id === id);
    if (!reqToAccept) return;

    setPending(pending.filter(r => r.id !== id));
    setAccepted([{ ...reqToAccept, status: 'accepted' }, ...accepted]);
    
    toast.success("Job Accepted!");
  };
  
  const handleReject = (id) => {
    const reqToReject = pending.find(r => r.id === id);
    if (!reqToReject) return;

    setPending(pending.filter(r => r.id !== id));
    setRejected([{ ...reqToReject, status: 'rejected' }, ...rejected]);

    toast.error("Job Rejected.");
  };

  // --- Badge Styling ---
  const getStatusBadge = (status) => {
    switch (status) {
      case "accepted":
        return "bg-green-100 text-green-700";
      case "pending":
        return "bg-yellow-100 text-yellow-700";
      case "rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const requestsToShow = 
    tab === 'pending' ? pending :
    tab === 'accepted' ? accepted :
    rejected; // Show rejected list

  return (
    <div className="min-h-screen bg-[#F5EFE6] p-5 md:p-10 font-sans">
      <Toaster position="top-center" />

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-3xl font-bold text-[#345B87]">
          Booking Requests
        </h2>
        <p className="text-lg text-[#4C5A69] mt-1">Review and manage new and upcoming jobs.</p>
      </motion.div>

      {/* TABS */}
      <div className="flex gap-4 md:gap-6 mt-6 border-b border-[#CBDCEB]">
        <button
          onClick={() => setTab("pending")}
          className={`relative py-3 px-2 font-semibold transition-colors ${
            tab === "pending"
              ? "text-[#345B87]"
              : "text-[#6D94C5] hover:text-[#345B87]"
          }`}
        >
          Pending ({pending.length})
          {tab === "pending" && (
            <motion.div 
              className="absolute bottom-0 left-0 right-0 h-1 bg-[#345B87]" 
              layoutId="underline"
            />
          )}
        </button>

        <button
          onClick={() => setTab("accepted")}
          className={`relative py-3 px-2 font-semibold transition-colors ${
            tab === "accepted"
              ? "text-[#345B87]"
              : "text-[#6D94C5] hover:text-[#345B87]"
          }`}
        >
          Accepted ({accepted.length})
          {tab === "accepted" && (
            <motion.div 
              className="absolute bottom-0 left-0 right-0 h-1 bg-[#345B87]" 
              layoutId="underline" 
            />
          )}
        </button>
        
        {/* New Rejected Tab */}
        <button
          onClick={() => setTab("rejected")}
          className={`relative py-3 px-2 font-semibold transition-colors ${
            tab === "rejected"
              ? "text-[#345B87]"
              : "text-[#6D94C5] hover:text-[#345B87]"
          }`}
        >
          Rejected ({rejected.length})
          {tab === "rejected" && (
            <motion.div 
              className="absolute bottom-0 left-0 right-0 h-1 bg-[#345B87]" 
              layoutId="underline" 
            />
          )}
        </button>
      </div>

      {/* REQUEST LIST */}
      <motion.div 
        className="mt-6 space-y-5"
        key={tab} // This tells framer-motion to re-run animations when tab changes
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <AnimatePresence>
          {requestsToShow.length > 0 ? (
            requestsToShow.map((req) => (
              <motion.div
                key={req.id}
                layout
                variants={itemVariants}
                exit="exit"
                className="bg-white border border-[#CBDCEB] p-5 rounded-2xl shadow-lg"
                whileHover={cardHover}
              >
                {/* TOP INFO */}
                <div className="flex flex-col sm:flex-row justify-between items-start mb-4 pb-4 border-b border-[#CBDCEB]">
                  <div className="flex items-center mb-3 sm:mb-0">
                    <img 
                      src={`https://placehold.co/100x100/E8DFCA/345B87?text=${req.clientName.charAt(0)}`} 
                      alt="Client"
                      className="w-12 h-12 rounded-full border-2 border-[#6D94C5] mr-4"
                    />
                    <div>
                      <h3 className="text-xl font-bold text-[#345B87]">
                        {req.clientName}
                      </h3>
                      <p className="flex items-center gap-2 text-sm text-[#345B87] font-medium">
                        <Phone size={14} /> {req.phone}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium capitalize ${
                      getStatusBadge(req.status)
                    }`}
                  >
                    {req.status}
                  </span>
                </div>

                {/* DETAILS */}
                <div>
                  <p className="text-[#4C5A69] text-sm font-medium">ISSUE:</p>
                  <p className="text-[#345B87] text-lg font-semibold">{req.issue}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                  <div className="flex items-center gap-2 text-[#4C5A69] bg-gray-50 p-3 rounded-lg">
                    <Clock size={18} className="text-[#6D94C5] flex-shrink-0" />
                    <div>
                      <p className="text-xs font-medium">TIME</p>
                      <p className="text-sm font-semibold text-[#345B87]">{req.time}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-[#4C5A69] bg-gray-50 p-3 rounded-lg">
                    <MapPin size={18} className="text-[#6D94C5] flex-shrink-0" />
                    <div>
                      <p className="text-xs font-medium">LOCATION</p>
                      <p className="text-sm font-semibold text-[#345B87]">{req.location}</p>
                    </div>
                  </div>
                </div>

                {/* ACTION BUTTONS (Only for pending) */}
                {req.status === "pending" && (
                  <motion.div 
                    className="flex flex-col sm:flex-row gap-4 mt-5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                  >
                    <motion.button
                      onClick={() => handleAccept(req.id)}
                      className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#345B87] text-white rounded-lg hover:bg-[#2a4a6e] transition font-semibold shadow-lg"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <CheckCircle size={18} />
                      Accept
                    </motion.button>

                    <motion.button
                      onClick={() => handleReject(req.id)}
                      className="flex-1 flex items-center justify-center gap-2 py-3 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition font-semibold"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <XCircle size={18} />
                      Reject
                    </motion.button>
                  </motion.div>
                )}
              </motion.div>
            ))
          ) : (
            <motion.div 
              variants={itemVariants} 
              className="text-center text-[#4C5A69] py-10 bg-white rounded-xl shadow-lg"
            >
              <p className="font-semibold text-lg">No {tab} requests found.</p>
              <p className="text-sm">New requests will appear here as they come in.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default BookingRequests;
