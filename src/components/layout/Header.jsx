import React, { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiZap, FiMenu, FiX } from "react-icons/fi";

const Header = () => {
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Shrink effect on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 shadow-sm transition-all duration-300 
      bg-[#6D94C5] text-white
      ${isScrolled ? "py-2 shadow-lg backdrop-blur-md" : "py-4"}
      `}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">

        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2">
          <FiZap className="text-[#CBDCEB] text-3xl" />
          <span className="text-2xl font-extrabold tracking-wide">
            Electrician Service
          </span>
        </Link>

        {/* DESKTOP MENU */}
        <nav className="hidden md:flex items-center gap-8">

          <NavLink
            to="/"
            className={({ isActive }) =>
              `text-[16px] font-medium transition ${
                isActive ? "text-[#CBDCEB]" : "text-white/90"
              } hover:text-[#CBDCEB]`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/login"
            className={({ isActive }) =>
              `text-[16px] font-medium transition ${
                isActive ? "text-[#CBDCEB]" : "text-white/90"
              } hover:text-[#CBDCEB]`
            }
          >
            Login
          </NavLink>

          <Link
            to="/signup"
            className="px-5 py-2 rounded-lg font-semibold bg-[#CBDCEB] text-[#345B87] shadow-md hover:bg-[#E8DFCA] transition"
          >
            Signup
          </Link>
        </nav>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden text-3xl text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-[#6D94C5] px-6 pb-5 pt-3 space-y-4 border-t border-white/20">

          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="block text-lg text-white hover:text-[#CBDCEB] transition"
          >
            Home
          </Link>

          <Link
            to="/login"
            onClick={() => setOpen(false)}
            className="block text-lg text-white hover:text-[#CBDCEB] transition"
          >
            Login
          </Link>

          <Link
            to="/signup"
            onClick={() => setOpen(false)}
            className="block w-full text-center text-lg py-2 rounded-lg bg-[#CBDCEB] text-[#345B87] font-semibold hover:bg-[#E8DFCA] transition"
          >
            Signup
          </Link>

        </div>
      )}
    </header>
  );
};

export default Header;
