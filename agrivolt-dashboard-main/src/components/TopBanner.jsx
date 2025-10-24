import React, { useState, useEffect } from "react";
import logout from "../assets/topBanner/logout.png";
import { useLocation } from "react-router-dom";
import avatar from "../assets/farmer_avatar.png";
import { useAuth } from "../contexts/AuthContext";

const TopBanner = () => {
  const location = useLocation();
  const [currentRouteName, setCurrentRouteName] = useState("Dashboard");
  const { logout: logoutUser } = useAuth();

  useEffect(() => {
    // Update the route name based on the current path
    switch (location.pathname) {
      case "/ai-analyses":
        setCurrentRouteName("AI Analyses");
        break;
      case "/carbon-footprint":
        setCurrentRouteName("Carbon Footprint");
        break;
      case "/agent":
        setCurrentRouteName("Agent AI");
        break;
      case "/contactUs":
        setCurrentRouteName("Contact Us");
        break;
      default:
        setCurrentRouteName("Dashboard");
        break;
    }
  }, [location.pathname]);
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-6 gap-4">
      <div className="flex items-center gap-3 sm:gap-4">
        <div className="w-1 h-6 sm:h-8 bg-gradient-to-b from-green-400 to-emerald-400 rounded-full"></div>
        <h1 className="text-white font-bold text-2xl sm:text-3xl tracking-wide">
          {currentRouteName}
        </h1>
      </div>
      
      <div className="flex items-center gap-2 sm:gap-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-3 sm:px-4 py-2 sm:py-3 w-full sm:w-auto">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="relative">
            <img src={avatar} className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-green-400/30" />
            <div className="absolute -bottom-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-green-400 rounded-full border-2 border-white"></div>
          </div>
          <div className="hidden sm:block">
            <div className="text-white font-semibold text-sm">agrivolt@gmail.com</div>
            <div className="text-green-200 text-xs">Administrator</div>
          </div>
        </div>
        
        <div className="hidden sm:block w-px h-8 bg-white/20"></div>
        
        <button 
          onClick={logoutUser}
          className="flex items-center gap-1 sm:gap-2 hover:bg-white/10 px-2 sm:px-4 py-2 rounded-xl transition-all duration-300 group touch-manipulation"
          title="Logout"
        >
          <img src={logout} alt="Logout" className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform duration-300" />
          <span className="text-xs sm:text-sm font-medium hidden sm:block">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default TopBanner;
