import { FiZap, FiFacebook, FiInstagram, FiTwitter } from "react-icons/fi";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#6D94C5] text-white pt-10 pb-6 mt-20 relative overflow-hidden">

      {/* Background Soft Glow */}
      <div className="absolute inset-0 bg-[#CBDCEB]/20 blur-2xl opacity-20"></div>

      <div className="max-w-6xl mx-auto px-5 relative">

        {/* Brand Section */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
          <div className="flex items-center gap-2">
            <FiZap className="text-[#CBDCEB] text-3xl drop-shadow-md" />
            <h2 className="text-2xl font-extrabold tracking-wide">
              Electrician Service
            </h2>
          </div>

          <p className="text-[#F5EFE6]/80 text-center md:text-left text-sm max-w-md">
            Affordable, verified & reliable electrical services at your doorstep.
          </p>
        </div>

        {/* Footer Grid Links */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center sm:text-left text-white/90">

          <div>
            <h4 className="font-semibold text-[#CBDCEB] mb-1 text-sm">Company</h4>
            <ul className="space-y-1 text-sm">
              <li><Link to="/" className="hover:text-[#CBDCEB]">Home</Link></li>
              <li><Link to="/about" className="hover:text-[#CBDCEB]">About Us</Link></li>
              <li><Link to="/services" className="hover:text-[#CBDCEB]">Services</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[#CBDCEB] mb-1 text-sm">Support</h4>
            <ul className="space-y-1 text-sm">
              <li><Link to="/contact" className="hover:text-[#CBDCEB]">Contact</Link></li>
              <li><Link to="/faq" className="hover:text-[#CBDCEB]">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[#CBDCEB] mb-1 text-sm">Legal</h4>
            <ul className="space-y-1 text-sm">
              <li><Link to="/privacy" className="hover:text-[#CBDCEB]">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-[#CBDCEB]">Terms & Conditions</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[#CBDCEB] mb-1 text-sm">Connect</h4>
            <div className="flex justify-center sm:justify-start gap-3 mt-2">
              <div className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition cursor-pointer">
                <FiFacebook size={18} />
              </div>
              <div className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition cursor-pointer">
                <FiInstagram size={18} />
              </div>
              <div className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition cursor-pointer">
                <FiTwitter size={18} />
              </div>
            </div>
          </div>

        </div>

        <div className="w-full h-px bg-white/20 my-4"></div>

        <p className="text-center text-white/80 text-xs">
          © {new Date().getFullYear()} Electrician Service — All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
