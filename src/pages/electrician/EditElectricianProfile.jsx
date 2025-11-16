import { useState, useEffect } from "react";
import { Camera, User, Phone, Mail, MapPin, Briefcase } from "lucide-react";
import { Clock, DollarSign } from "lucide-react";
import { motion } from "framer-motion";
import { toast, Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { mockProfileData } from "./data";
import {
  containerVariants,
  itemVariants,
} from "../../components/common/Animation";
import { FormInput } from "../../components/common/FormInput";

const EditElectricianProfile = () => {
  const [profile, setProfile] = useState(mockProfileData);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Simulate fetching data when the component loads
  useEffect(() => {
    // In a real app, you would fetch this data from your API
    // const fetchProfile = async () => {
    //   const res = await electricianApi.getProfile();
    //   setProfile(res.data.profile);
    //   setLoading(false);
    // }
    // fetchProfile();

    // For now, just use mock data
    setProfile(mockProfileData);
    setLoading(false);
  }, []);

  const handleChange = (field, value) => {
    setProfile({ ...profile, [field]: value });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfile({ ...profile, profileImage: URL.createObjectURL(file) });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, you would send this 'profile' object to your API
    // await electricianApi.updateProfile(profile);
    console.log("Saving profile:", profile);
    toast.success("Profile updated successfully!");
    navigate("/electrician/dashboard");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F5EFE6] p-6 flex items-center justify-center">
        <p className="text-[#345B87]">Loading Profile...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5EFE6] p-5 md:p-10 font-sans">
      <Toaster position="top-center" />

      {/* Header */}
      <motion.h2
        className="text-3xl font-bold text-[#345B87] mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Manage Your Profile
      </motion.h2>

      {/* Card */}
      <motion.form
        onSubmit={handleSubmit}
        className="bg-white border border-[#CBDCEB] p-6 rounded-2xl shadow-lg max-w-3xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        {/* Profile Image */}
        <motion.div
          className="flex justify-center mb-6"
          variants={itemVariants} // This variant doesn't need container, but it's fine
        >
          <label className="relative cursor-pointer group">
            <img
              src={
                profile.profileImage ||
                "https://cdn-icons-png.flaticon.com/512/149/149071.png"
              }
              className="w-32 h-32 rounded-full object-cover border-4 border-[#CBDCEB] group-hover:border-[#6D94C5] transition-all"
            />
            <motion.span
              className="absolute bottom-1 right-1 bg-[#6D94C5] p-3 rounded-full text-white shadow-md"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Camera size={20} />
            </motion.span>
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={handleImageUpload}
            />
          </label>
        </motion.div>

        {/* Form */}
        <motion.div
          className="grid md:grid-cols-2 gap-5"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Full Name */}
          <motion.div variants={itemVariants}>
            <FormInput
              label="Full Name"
              icon={User}
              type="text"
              value={profile.fullName}
              onChange={(e) => handleChange("fullName", e.target.value)}
            />
          </motion.div>

          {/* Email */}
          <motion.div variants={itemVariants}>
            <FormInput
              label="Email"
              icon={Mail}
              type="email"
              value={profile.email}
              onChange={(e) => handleChange("email", e.target.value)}
            />
          </motion.div>

          {/* Phone */}
          <motion.div variants={itemVariants}>
            <FormInput
              label="Phone"
              icon={Phone}
              type="text"
              value={profile.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
            />
          </motion.div>

          {/* Speciality */}
          <motion.div variants={itemVariants}>
            <FormInput
              label="Speciality"
              icon={Briefcase}
              type="text"
              value={profile.speciality}
              placeholder="e.g., Wiring, AC Repair"
              onChange={(e) => handleChange("speciality", e.target.value)}
            />
          </motion.div>

          {/* Experience */}
          <motion.div variants={itemVariants}>
            <FormInput
              label="Experience"
              icon={Clock}
              type="text"
              value={profile.experience}
              placeholder="e.g., 5 Years"
              onChange={(e) => handleChange("experience", e.target.value)}
            />
          </motion.div>

          {/* Hourly Rate */}
          <motion.div variants={itemVariants}>
            <FormInput
              label="Hourly Rate (₹)"
              icon={DollarSign}
              type="number"
              value={profile.hourlyRate}
              onChange={(e) => handleChange("hourlyRate", e.target.value)}
            />
          </motion.div>

          {/* City */}
          <motion.div variants={itemVariants}>
            <FormInput
              label="City"
              icon={MapPin}
              type="text"
              value={profile.city}
              onChange={(e) => handleChange("city", e.target.value)}
            />
          </motion.div>

          {/* State */}
          <motion.div variants={itemVariants}>
            <FormInput
              label="State"
              icon={MapPin}
              type="text"
              value={profile.state}
              onChange={(e) => handleChange("state", e.target.value)}
            />
          </motion.div>

          {/* Pincode */}
          <motion.div variants={itemVariants} className="md:col-span-2">
            <FormInput
              label="Pincode"
              icon={MapPin}
              type="text"
              value={profile.pincode}
              onChange={(e) => handleChange("pincode", e.target.value)}
            />
          </motion.div>
        </motion.div>

        {/* Save Button */}
        <motion.button
          type="submit"
          className="mt-6 w-full bg-[#345B87] hover:bg-[#2a4a6e] text-white py-3.5 rounded-lg font-semibold shadow-lg transition"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
        >
          Save Changes
        </motion.button>
      </motion.form>
    </div>
  );
};

export default EditElectricianProfile;
