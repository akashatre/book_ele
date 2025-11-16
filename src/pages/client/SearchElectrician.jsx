import { useState, useMemo } from "react";
import { Search, Star, MapPin, Briefcase } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  containerVariants,
  itemVariants,
  cardHover,
} from "../../components/common/Animation";
import { mockElectricians } from "./data.js";
const SearchElectrician = () => {
  const [query, setQuery] = useState("");
  const [experience, setExperience] = useState("");
  const [speciality, setSpeciality] = useState("");
  const [priceRange, setPriceRange] = useState("");
  const navigate = useNavigate();

  // Memoized filtering logic
  const filteredElectricians = useMemo(() => {
    return mockElectricians.filter((e) => {
      // 1. Filter by Search Query (Name, Location, Speciality)
      const searchQuery = query.toLowerCase();
      const matchesQuery =
        e.name.toLowerCase().includes(searchQuery) ||
        e.location.toLowerCase().includes(searchQuery) ||
        e.specialities.some((s) => s.toLowerCase().includes(searchQuery));

      // 2. Filter by Experience
      let matchesExperience = true;
      if (experience) {
        const [min, max] = experience.split("-").map(Number);
        if (max) {
          matchesExperience = e.experience >= min && e.experience <= max;
        } else {
          matchesExperience = e.experience >= min; // For "5+"
        }
      }

      // 3. Filter by Speciality
      let matchesSpeciality = true;
      if (speciality) {
        matchesSpeciality = e.specialities.includes(speciality);
      }

      // 4. Filter by Price Range
      let matchesPrice = true;
      if (priceRange) {
        const [min, max] = priceRange.split("-").map(Number);
        if (max) {
          matchesPrice = e.price >= min && e.price <= max;
        } else {
          matchesPrice = e.price >= min;
        }
      }

      return (
        matchesQuery && matchesExperience && matchesSpeciality && matchesPrice
      );
    });
  }, [query, experience, speciality, priceRange]);

  return (
    <div className="min-h-screen bg-[#F5EFE6] p-5 md:p-10 font-sans">
      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-3xl font-bold text-[#345B87]">
          Find an Electrician
        </h2>
        <p className="text-[#4C5A69] text-lg mt-1">
          Search and book verified electricians near your location.
        </p>
      </motion.div>

      {/* SEARCH BAR */}
      <motion.div
        className="mt-5 bg-white p-4 border border-[#CBDCEB] rounded-xl shadow-lg flex flex-col sm:flex-row items-center gap-3"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Search size={22} className="text-[#6D94C5] hidden sm:block" />

        <input
          type="text"
          value={query}
          placeholder="Search by city, pincode, or electrician name"
          onChange={(e) => setQuery(e.target.value)}
          className="w-full bg-transparent outline-none text-[#345B87] p-2 sm:p-0"
        />

        <motion.button
          className="w-full sm:w-auto px-6 py-3 bg-[#6D94C5] text-white rounded-lg shadow hover:bg-[#345B87] transition font-semibold"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Search
        </motion.button>
      </motion.div>

      {/* FILTERS */}
      <motion.div
        className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.2 }}
      >
        <motion.select
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
          className="p-3 bg-white border border-[#CBDCEB] rounded-lg text-[#345B87] text-sm outline-none shadow-md"
          variants={itemVariants}
        >
          <option value="">All Experience</option>
          <option value="1-2">1-2 years</option>
          <option value="3-5">3-5 years</option>
          <option value="5-99">5+ years</option>
        </motion.select>

        <motion.select
          value={speciality}
          onChange={(e) => setSpeciality(e.target.value)}
          className="p-3 bg-white border border-[#CBDCEB] rounded-lg text-[#345B87] text-sm outline-none shadow-md"
          variants={itemVariants}
        >
          <option value="">All Specialities</option>
          <option>Wiring</option>
          <option>AC Repair</option>
          <option>Lighting Setup</option>
          <option>Appliance Repair</option>
        </motion.select>

        <motion.select
          value={priceRange}
          onChange={(e) => setPriceRange(e.target.value)}
          className="p-3 bg-white border border-[#CBDCEB] rounded-lg text-[#345B87] text-sm outline-none shadow-md"
          variants={itemVariants}
        >
          <option value="">All Price Ranges</option>
          <option value="0-300">₹0 - ₹300</option>
          <option value="301-600">₹301 - ₹600</option>
          <option value="601-9999">₹600+</option>
        </motion.select>
      </motion.div>

      {/* ELECTRICIAN LIST */}
      <h3 className="text-xl font-semibold text-[#345B87] mt-10">
        Available Electricians ({filteredElectricians.length})
      </h3>

      <motion.div
        className="mt-4 grid grid-cols-1 gap-5"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <AnimatePresence>
          {filteredElectricians.length > 0 ? (
            filteredElectricians.map((item) => (
              <motion.div
                key={item.id}
                className="bg-white p-5 border border-[#CBDCEB] rounded-xl shadow-lg flex flex-col sm:flex-row justify-between sm:items-start"
                variants={itemVariants}
                exit="exit"
                layout
                whileHover={cardHover}
              >
                {/* LEFT INFO */}
                <div className="flex">
                  <img
                    src={`https://placehold.co/100x100/E8DFCA/345B87?text=${item.name.charAt(
                      0
                    )}`}
                    alt="Electrician"
                    className="w-16 h-16 rounded-full border-2 border-[#6D94C5] mr-4 hidden sm:block"
                  />
                  <div>
                    <h4 className="text-lg font-bold text-[#345B87]">
                      {item.name}
                    </h4>

                    <div className="flex items-center gap-2 mt-1 text-sm text-[#4C5A69]">
                      <Star
                        size={18}
                        className="text-yellow-400"
                        fill="currentColor"
                        strokeWidth={0}
                      />
                      {item.rating} Rating
                    </div>

                    <div className="flex items-center gap-2 text-sm text-[#4C5A69] mt-1">
                      <Briefcase size={18} className="text-[#6D94C5]" />
                      {item.experience}+ years experience
                    </div>

                    <div className="flex items-center gap-2 text-sm text-[#4C5A69] mt-1">
                      <MapPin size={18} className="text-[#6D94C5]" />
                      {item.location}
                    </div>

                    <p className="text-sm text-[#345B87] font-semibold mt-2">
                      Speciality: {item.specialities.join(", ")}
                    </p>
                  </div>
                </div>

                {/* RIGHT SIDE ACTION */}
                <div className="text-left sm:text-right mt-4 sm:mt-0">
                  <p className="text-[#345B87] font-bold text-lg">
                    ₹{item.price}/hr
                  </p>

                  <motion.button
                    onClick={() => navigate(`/client/book/${item.id}`)}
                    className="mt-3 px-6 py-2.5 bg-[#6D94C5] text-white rounded-lg text-sm shadow hover:bg-[#345B87] transition font-semibold"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Book Now
                  </motion.button>
                </div>
              </motion.div>
            ))
          ) : (
            <motion.div
              className="text-center p-10 bg-white rounded-lg shadow-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <h4 className="text-xl font-semibold text-[#345B87]">
                No Electricians Found
              </h4>
              <p className="text-[#4C5A69] mt-2">
                Try adjusting your search or filters to find the best match.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default SearchElectrician;
