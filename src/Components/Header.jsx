import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiSun, FiMoon, FiBell, FiSettings } from "react-icons/fi";
import logo from "../../public/favicon.png";

const Header = ({ user }) => {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    if (theme === "dark") document.documentElement.setAttribute("data-theme", "dark");
    else document.documentElement.setAttribute("data-theme", "light");
  }, [theme]);

  return (
    <header className="sticky top-0 w-full z-30 bg-base-100 border-b border-base-300 shadow-sm">
      <div className="flex justify-between items-center px-5 py-3 sm:px-8">
        
        {/* Left: Logo */}
        <a href="/" className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-all">
          <motion.img
            src={logo}
            alt="Website Logo"
            className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
            initial={{ rotate: 0 }}
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
          />
          <span className="font-semibold text-lg hidden sm:inline text-primary">Flux Dashboard</span>
        </a>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Notifications */}
          <button className="relative p-2 rounded-lg hover:bg-base-200 transition">
            <FiBell size={20} />
            <span className="absolute top-1 right-1 flex items-center justify-center w-3.5 h-3.5 bg-red-500 text-white text-[10px] rounded-full">
              3
            </span>
          </button>

          {/* Settings */}
          <button className="p-2 rounded-lg hover:bg-base-200 transition">
            <FiSettings size={20} />
          </button>

          {/* Theme Toggle */}
          <motion.button
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="p-2 rounded-lg hover:bg-base-200 transition"
            whileTap={{ rotate: 90, scale: 0.9 }}
          >
            {theme === "light" ? <FiMoon size={20} /> : <FiSun size={20} />}
          </motion.button>

          {/* User Info */}
          <div className="flex items-center gap-2">
            <img
              src={user?.photoURL || "https://img.icons8.com/ios-filled/50/000000/user.png"}
              alt="User Avatar"
              className="w-8 h-8 rounded-full border border-base-300"
            />
            <span className="hidden md:inline text-sm font-medium">{user?.name || "John Doe"}</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
