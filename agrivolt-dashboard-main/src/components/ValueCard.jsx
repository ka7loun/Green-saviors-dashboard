import React from "react";

const ValueCard = ({
  title,
  value,
  change,
  positive = true,
  Icon,
  onClick,
}) => {
  return (
    <div
      className="group relative bg-white/10 backdrop-blur-md w-full h-44 sm:h-48 p-4 sm:p-6 rounded-3xl cursor-pointer hover:bg-white/15 hover:shadow-2xl hover:shadow-green-500/20 transition-all duration-500 ease-out transform hover:scale-[1.02] hover:-translate-y-1 border border-white/20 hover:border-green-400/30 overflow-hidden touch-manipulation card-mobile"
      onClick={onClick}
    >
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 via-transparent to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      {/* Animated border */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-green-400/20 via-emerald-400/20 to-green-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-[1px]">
        <div className="w-full h-full bg-gradient-to-br from-[#1c3d1b] to-[#1f7c22] rounded-3xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <div className="flex items-center gap-2 sm:gap-3">
            {Icon && (
              <div className="p-2 sm:p-3 rounded-2xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 group-hover:from-green-400/30 group-hover:to-emerald-400/30 transition-all duration-500 shadow-lg group-hover:shadow-green-500/25">
                <Icon size={18} className="sm:w-[22px] sm:h-[22px] text-green-400 group-hover:text-green-300 transition-colors duration-300" />
              </div>
            )}
            <h3 className="text-white text-xs sm:text-sm font-semibold group-hover:text-green-100 transition-colors duration-300 leading-tight">{title}</h3>
          </div>
          <div className="flex items-center gap-2">
            <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
            </div>
            <div className="opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-4 group-hover:translate-x-0">
              <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Value Section */}
        <div className="flex-1 flex flex-col justify-center">
          <div className="mb-3 sm:mb-4">
            <p className="text-white text-2xl sm:text-3xl font-bold group-hover:text-green-100 transition-colors duration-300 mb-2">{value}</p>
            
            {/* Progress bar for visual representation */}
            <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-1000 ${
                  positive 
                    ? 'bg-gradient-to-r from-green-400 to-emerald-400' 
                    : 'bg-gradient-to-r from-red-400 to-orange-400'
                }`}
                style={{ 
                  width: positive ? '85%' : '65%',
                  animation: 'pulse 2s ease-in-out infinite'
                }}
              ></div>
            </div>
          </div>

          {/* Change indicator */}
          <div className="flex items-center gap-2">
            <div className={`flex items-center gap-1 px-2 py-1 rounded-full ${
              positive 
                ? 'bg-green-500/20 text-green-400' 
                : 'bg-red-500/20 text-red-400'
            } group-hover:scale-105 transition-transform duration-300`}>
              <div className={`w-1.5 h-1.5 rounded-full ${
                positive ? 'bg-green-400' : 'bg-red-400'
              }`}></div>
              <span className="text-xs font-medium">{change}</span>
            </div>
          </div>
        </div>

        {/* Bottom accent line */}
        <div className="mt-4 h-0.5 bg-gradient-to-r from-transparent via-green-400/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>

      {/* Floating particles effect */}
      <div className="absolute top-4 right-4 w-1 h-1 bg-green-400/30 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-ping"></div>
      <div className="absolute bottom-4 left-4 w-1 h-1 bg-emerald-400/30 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-ping" style={{ animationDelay: '0.5s' }}></div>
    </div>
  );
};

export default ValueCard;
