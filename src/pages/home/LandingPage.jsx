import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  CheckBadgeIcon,
  BoltIcon,
  ChatBubbleLeftRightIcon,
  MapPinIcon,
  UserSearchIcon,
  CalendarCheckIcon,
  ChatBubbleIcon,
} from "./Icons";

import { fadeIn, staggerContainer, cardHover } from "./Animations";

export const LandingPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5EFE6] font-sans">
      {/* HERO SECTION - FULLY RESPONSIVE */}
      <section className="relative w-full min-h-[550px] flex items-center">
        {/* BG Image */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1646640381839-02748ae8ddf0?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            className="w-full h-full object-cover object-center"
            alt="Electrician"
            loading="eager"
          />
        </div>

        {/* Soft Gradient Overlay — NOT BLURRING IMAGE */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F5EFE6]/85 via-[#F5EFE6]/70 to-[#F5EFE6]/85"></div>
        {/* Hero Content */}
        <div className="relative max-w-7xl mx-auto px-6 py-16 md:py-24 w-full flex flex-col justify-center">
          <motion.h1
            className="text-4xl md:text-6xl font-extrabold text-[#345B87] leading-tight 
            text-center md:text-left max-w-xl mx-auto md:mx-0"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            Reliable Electricians
            <span className="block text-[#6D94C5] mt-2">At Your Service</span>
          </motion.h1>

          <motion.p
            className="mt-4 text-base md:text-lg text-[#4C5A69] text-center md:text-left 
            leading-relaxed max-w-md mx-auto md:mx-0"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Hire trusted and certified electricians near you with instant
            booking and real-time support.
          </motion.p>

          {/* SEARCH BAR */}
          <motion.div
            className="mt-6 bg-white border border-[#CBDCEB] p-4 rounded-xl shadow-lg 
            flex flex-col sm:flex-row gap-3 max-w-md mx-auto md:mx-0 w-full"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <input
              type="text"
              placeholder="Enter your location..."
              className="flex-1 bg-transparent outline-none text-[#345B87] placeholder-[#345B87]/60 text-sm"
            />

            <button
              className="px-6 py-3 bg-[#6D94C5] text-white font-semibold rounded-lg 
            hover:bg-[#345B87] transition w-full sm:w-auto text-sm"
            >
              Search
            </button>
          </motion.div>

          {/* BUTTONS */}
          <motion.div
            className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md mx-auto md:mx-0 w-full"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <Link
              to="/signup"
              className="w-full sm:w-auto px-6 py-3 text-sm bg-[#6D94C5] 
              text-white rounded-lg font-semibold shadow hover:bg-[#345B87] text-center transition"
            >
              Create Client Account
            </Link>

            <Link
              to="/electrician-register"
              className="w-full sm:w-auto px-6 py-3 text-sm bg-[#CBDCEB] 
              text-[#345B87] rounded-lg font-semibold shadow hover:bg-[#E8DFCA] text-center transition"
            >
              Join as Electrician
            </Link>
          </motion.div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <motion.section
        className="py-20 bg-[#E8DFCA]"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.h3
            className="text-3xl font-bold text-[#345B87]"
            variants={fadeIn}
          >
            Why Choose Us?
          </motion.h3>

          <div className="grid md:grid-cols-3 gap-10 mt-14">
            {/* CARD 1 */}
            <motion.div
              className="p-8 bg-[#F5EFE6] rounded-xl border border-[#E8DFCA] shadow-md"
              variants={fadeIn}
              whileHover={cardHover}
            >
              <div
                className="w-16 h-16 mx-auto rounded-full bg-[#6D94C5] text-white 
              flex items-center justify-center mb-4"
              >
                <CheckBadgeIcon />
              </div>
              <h4 className="text-xl font-semibold text-[#345B87] mb-2">
                Verified Technicians
              </h4>
              <p className="text-[#4C5A69]">
                All electricians are trained and identity-verified.
              </p>
            </motion.div>

            {/* CARD 2 */}
            <motion.div
              className="p-8 bg-[#F5EFE6] rounded-xl border border-[#E8DFCA] shadow-md"
              variants={fadeIn}
              whileHover={cardHover}
            >
              <div
                className="w-16 h-16 mx-auto rounded-full bg-[#CBDCEB] text-[#345B87] 
              flex items-center justify-center mb-4"
              >
                <BoltIcon />
              </div>
              <h4 className="text-xl font-semibold text-[#345B87] mb-2">
                Instant Booking
              </h4>
              <p className="text-[#4C5A69]">
                Book experts instantly with one tap.
              </p>
            </motion.div>

            {/* CARD 3 */}
            <motion.div
              className="p-8 bg-[#F5EFE6] rounded-xl border border-[#E8DFCA] shadow-md"
              variants={fadeIn}
              whileHover={cardHover}
            >
              <div
                className="w-16 h-16 mx-auto rounded-full bg-[#E8DFCA] text-[#345B87] 
              flex items-center justify-center mb-4"
              >
                <ChatBubbleLeftRightIcon />
              </div>
              <h4 className="text-xl font-semibold text-[#345B87] mb-2">
                Real-time Support
              </h4>
              <p className="text-[#4C5A69]">Chat with professionals anytime.</p>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* HOW IT WORKS */}
      <motion.section
        className="py-24 max-w-6xl mx-auto px-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        <motion.h3
          className="text-3xl font-bold text-[#345B87] text-center"
          variants={fadeIn}
        >
          How It Works
        </motion.h3>

        <div className="grid md:grid-cols-4 gap-10 mt-16 text-center">
          {/* Step 1 */}
          <motion.div variants={fadeIn}>
            <div
              className="w-24 h-24 mx-auto bg-[#6D94C5] text-white rounded-full 
            flex items-center justify-center mb-3 border-4 border-[#CBDCEB] shadow"
            >
              <MapPinIcon />
            </div>
            <h4 className="font-bold text-lg text-[#345B87]">Enter Location</h4>
            <p className="text-sm text-[#4C5A69]">Tell us your city/area.</p>
          </motion.div>

          {/* Step 2 */}
          <motion.div variants={fadeIn}>
            <div
              className="w-24 h-24 mx-auto bg-[#CBDCEB] text-[#345B87] rounded-full 
            flex items-center justify-center mb-3 border-4 border-[#6D94C5] shadow"
            >
              <UserSearchIcon />
            </div>
            <h4 className="font-bold text-lg text-[#345B87]">Find Experts</h4>
            <p className="text-sm text-[#4C5A69]">
              Browse top-rated electricians.
            </p>
          </motion.div>

          {/* Step 3 */}
          <motion.div variants={fadeIn}>
            <div
              className="w-24 h-24 mx-auto bg-[#E8DFCA] text-[#345B87] rounded-full 
            flex items-center justify-center mb-3 border-4 border-[#CBDCEB] shadow"
            >
              <CalendarCheckIcon />
            </div>
            <h4 className="font-bold text-lg text-[#345B87]">Book Service</h4>
            <p className="text-sm text-[#4C5A69]">
              Choose your preferred time.
            </p>
          </motion.div>

          {/* Step 4 */}
          <motion.div variants={fadeIn}>
            <div
              className="w-24 h-24 mx-auto bg-[#F5EFE6] text-[#345B87] rounded-full 
            flex items-center justify-center mb-3 border-4 border-[#E8DFCA] shadow"
            >
              <ChatBubbleIcon />
            </div>
            <h4 className="font-bold text-lg text-[#345B87]">
              Chat & Get Help
            </h4>
            <p className="text-sm text-[#4C5A69]">
              Get real-time expert support.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* CTA SECTION */}
      <section className="w-full py-24 bg-gradient-to-r from-[#6D94C5] via-[#87AEE2] to-[#6D94C5] text-white text-center">
        <motion.h3
          className="text-4xl font-extrabold"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          Need an Electrician?
        </motion.h3>

        <p className="text-[#F5EFE6] mt-3 text-lg max-w-lg mx-auto">
          Book skilled professionals instantly and enjoy seamless service.
        </p>

        <motion.div
          className="mt-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <Link
            to="/signup"
            className="px-10 py-4 bg-[#CBDCEB] text-[#345B87] font-bold rounded-2xl 
            shadow-xl hover:bg-[#E8DFCA] transition"
          >
            Get Started
          </Link>
        </motion.div>
      </section>
    </div>
  );
};
