import React, { useState, useEffect } from "react";
import { FiSun, FiMoon, FiBell, FiSettings } from "react-icons/fi";
import Container from "./Container";
import logo from "../../public/favicon.png";

const Header = ({ user }) => {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    if (theme === "dark") document.documentElement.setAttribute("data-theme", "dark");
    else document.documentElement.setAttribute("data-theme", "light");
  }, [theme]);

  return (
    <header className="w-full bg-base-100 shadow-md pos-rel">
      <Container>
        <div className="flex justify-between items-center p-4">
          {/* Left: Logo */}
          <div className="text-xl font-bold clr-primary">
            <a href="/">
              <img src={logo} alt="It is website logo" className="size-10 sm:size-12 md:size-14 object-contain"/>
            </a>
          </div>

          {/* Right: Icons + User */}
          <div className="flex items-center space-x-3 md:space-x-4">
            {/* Notifications */}
            <button className="relative p-2 cursor-pointer">
              <FiBell size={20} />
              <span className="absolute top-0 right-0 flex items-center justify-center w-4 h-4 bg-red-500 text-white text-xs rounded-full">3</span>
            </button>

            {/* Settings */}
            <button className="p-2 cursor-pointer">
              <FiSettings size={20} />
            </button>

            {/* Theme Toggle */}
            <button
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              className="p-2 cursor-pointer"
            >
              {theme === "light" ? <FiMoon size={20} /> : <FiSun size={20} />}
            </button>

            {/* User Info */}
            <div className="flex items-center space-x-2">
              <img
                src={user?.photoURL || "https://img.icons8.com/ios-filled/50/000000/user.png"}
                alt="User Avatar"
                className="w-8 h-8 bor-radiu-full"
              />
              <span className="text-sm font-medium clr-primary hidden md:inline">{user?.name || "John Doe"}</span>
            </div>
          </div>
        </div>
      </Container>
    </header>
  );
};

export default Header;
