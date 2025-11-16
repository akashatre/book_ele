import { motion } from "framer-motion";
import { useAuth } from "../../context/AuthContext";
import { User, Mail, Phone, MapPin, LogOut } from "lucide-react";

const ClientProfile = () => {
  const { user, logout } = useAuth();

  return (
    <motion.div 
      className="min-h-screen bg-[#F5EFE6] p-6 md:p-10 font-sans"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="max-w-xl mx-auto bg-white p-6 rounded-xl border border-[#CBDCEB] shadow-lg">
        
        {/* HEADER */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-[#E8DFCA] rounded-full flex justify-center items-center border-2 border-[#6D94C5]">
            <User size={36} className="text-[#345B87]" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-[#345B87]">
              {user?.name || "Client Name"}
            </h2>
            <p className="text-[#4C5A69]">Client Profile</p>
          </div>
        </div>

        {/* DETAILS */}
        <div className="space-y-4">
          <div className="p-4 bg-[#F5EFE6] rounded-lg flex items-center gap-3 border border-[#CBDCEB]">
            <Mail className="text-[#345B87]" />
            <span className="text-[#345B87] font-medium">{user?.email}</span>
          </div>

          <div className="p-4 bg-[#F5EFE6] rounded-lg flex items-center gap-3 border border-[#CBDCEB]">
            <Phone className="text-[#345B87]" />
            <span className="text-[#345B87] font-medium">{user?.phone || "Not Provided"}</span>
          </div>

          <div className="p-4 bg-[#F5EFE6] rounded-lg flex items-center gap-3 border border-[#CBDCEB]">
            <MapPin className="text-[#345B87]" />
            <span className="text-[#345B87] font-medium">{user?.location || "Not Provided"}</span>
          </div>
        </div>

        {/* LOGOUT BUTTON */}
        <motion.button
          onClick={logout}
          className="w-full mt-6 py-3 bg-red-500 text-white rounded-lg font-semibold shadow hover:bg-red-600 transition flex items-center justify-center gap-2"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.95 }}
        >
          <LogOut size={20} />
          Logout
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ClientProfile;
