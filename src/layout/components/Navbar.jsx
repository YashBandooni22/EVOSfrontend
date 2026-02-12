import React from "react";
import { NavLink } from "react-router-dom";

const NavLinkItem = ({ to, label }) => {
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        `relative text-sm uppercase tracking-wide transition-colors duration-200
        ${isActive
          ? "text-red-500"
          : "text-white hover:text-red-400"
        }`
      }
    >
      {({ isActive }) => (
        <>
          {label}
          {isActive && (
            <span className="absolute left-0 -bottom-2 h-[2px] w-full bg-red-500" />
          )}
        </>
      )}
    </NavLink>
  );
};

const Navbar = () => {
  return (
    <nav className="absolute top-0 left-0 w-full z-50">
      {/* Shadow / Gradient Layer */}
      <div className="absolute inset-0 h-32 bg-gradient-to-b from-black/90 via-black/50 to-transparent pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-16">
        <div className="flex h-20 items-center justify-between">

          {/* Left Navigation */}
          <div className="flex items-center gap-10">
            <NavLinkItem to="/" label="Home" />
            <NavLinkItem to="/about" label="About" />
            <NavLinkItem to="/project" label="Project" />
            <NavLinkItem to="/corporate" label="Corporate" />
          </div>

          {/* Logo */}
          <div className="flex items-center">
            <img
              src="/Layer_1.png"
              alt="Evos Logo"
              className="h-10 object-contain"
            />
          </div>

          {/* Right Navigation */}
          <div className="flex items-center gap-10">
            <NavLinkItem to="/career" label="Career" />
            <NavLinkItem to="/communication" label="Communication" />
            <NavLinkItem to="/contact-us" label="Contact Us" />
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
