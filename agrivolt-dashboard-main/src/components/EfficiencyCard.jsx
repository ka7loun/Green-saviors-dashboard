import React, { useState } from "react";
import { Leaf, TrendingUp, Zap, Droplets, Info } from "lucide-react";

const EfficiencyCard = ({ onClick }) => {
  const [showFertilizerInfo, setShowFertilizerInfo] = useState(false);

  const fertilizerComposition = {
    nitrogen: { value: 2.8, unit: "%", label: "Azote (N)", quality: "Élevé" },
    phosphorus: { value: 1.2, unit: "%", label: "Phosphore (P)", quality: "Moyen" },
    potassium: { value: 0.9, unit: "%", label: "Potassium (K)", quality: "Bon" },
    organicMatter: { value: 45, unit: "%", label: "Matière Organique", quality: "Très Élevé" },
    pH: { value: 7.1, unit: "", label: "pH", quality: "Optimal" },
    moisture: { value: 65, unit: "%", label: "Humidité", quality: "Idéal" }
  };

  const handleFertilizerClick = (e) => {
    e.stopPropagation();
    setShowFertilizerInfo(!showFertilizerInfo);
  };

  return (
    <div
      className="group relative bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-md w-full h-44 sm:h-48 p-4 sm:p-6 rounded-3xl cursor-pointer hover:from-green-400/25 hover:to-emerald-400/25 hover:shadow-2xl hover:shadow-green-500/30 transition-all duration-500 ease-out transform hover:scale-[1.02] hover:-translate-y-1 border border-green-500/30 hover:border-green-400/60 overflow-hidden touch-manipulation card-mobile"
      onClick={onClick}
    >
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-4 right-4 w-20 h-20 bg-green-400/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-4 left-4 w-16 h-16 bg-emerald-400/20 rounded-full blur-lg animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-gradient-to-br from-green-500/30 to-emerald-500/30 group-hover:from-green-400/40 group-hover:to-emerald-400/40 transition-all duration-500 shadow-lg group-hover:shadow-green-500/25">
              <Leaf className="w-6 h-6 text-green-400 group-hover:text-green-300 transition-colors duration-300" />
            </div>
            <h3 className="text-white text-sm font-semibold group-hover:text-green-100 transition-colors duration-300">
              System Efficiency
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
              <TrendingUp className="w-4 h-4 text-green-400" />
            </div>
            <div className="opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-4 group-hover:translate-x-0">
              <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Efficiency Metrics */}
        <div className="flex-1 flex items-center justify-between">
          {/* Biogas Efficiency */}
          <div className="flex-1 text-center group-hover:scale-105 transition-transform duration-300">
            <div className="relative mb-3">
              {/* Circular Progress */}
              <div className="relative w-16 h-16 mx-auto mb-2">
                <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="2"
                  />
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="url(#biogasGradient)"
                    strokeWidth="2"
                    strokeDasharray="92, 100"
                    strokeLinecap="round"
                    className="transition-all duration-1000"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white text-lg font-bold group-hover:text-green-100 transition-colors duration-300">92%</span>
                </div>
                <defs>
                  <linearGradient id="biogasGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#22c55e" />
                    <stop offset="100%" stopColor="#16a34a" />
                  </linearGradient>
                </defs>
              </div>
              
              <div className="flex items-center justify-center gap-1 mb-1">
                <Zap className="w-3 h-3 text-green-400" />
                <span className="text-green-200 text-xs font-medium">BIOGAS</span>
              </div>
              
              {/* Mini progress bar */}
              <div className="w-12 h-1 bg-white/20 rounded-full mx-auto">
                <div className="w-11 h-1 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full transition-all duration-1000" style={{width: '92%'}}></div>
              </div>
            </div>
          </div>
          
          {/* Divider */}
          <div className="w-px h-20 bg-gradient-to-b from-transparent via-white/20 to-transparent"></div>
          
          {/* Fertilizer Efficiency */}
          <div className="flex-1 text-center group-hover:scale-105 transition-transform duration-300">
            <div className="relative mb-3">
              {/* Circular Progress */}
              <div className="relative w-16 h-16 mx-auto mb-2">
                <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="2"
                  />
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="url(#fertilizerGradient)"
                    strokeWidth="2"
                    strokeDasharray="61, 100"
                    strokeLinecap="round"
                    className="transition-all duration-1000"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white text-lg font-bold group-hover:text-green-100 transition-colors duration-300">61%</span>
                </div>
                <defs>
                  <linearGradient id="fertilizerGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#1d4ed8" />
                  </linearGradient>
                </defs>
              </div>
              
              <div className="flex items-center justify-center gap-1 mb-1">
                <Droplets className="w-3 h-3 text-blue-400" />
                <span className="text-blue-200 text-xs font-medium">FERTILIZER</span>
                <button
                  onClick={handleFertilizerClick}
                  className="ml-1 p-1 rounded-full hover:bg-blue-400/20 transition-colors duration-200 mobile-button mobile-touch-target"
                  title="Voir la composition"
                >
                  <Info className="w-2.5 h-2.5 text-blue-400" />
                </button>
              </div>
              
              {/* Mini progress bar */}
              <div className="w-12 h-1 bg-white/20 rounded-full mx-auto">
                <div className="w-7 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full transition-all duration-1000" style={{width: '61%'}}></div>
              </div>

              {/* Quick composition preview */}
              <div className="mt-2 text-xs text-blue-200">
                <div className="flex justify-center gap-2">
                  <span className="bg-blue-500/20 px-1.5 py-0.5 rounded text-blue-300">N: 2.8%</span>
                  <span className="bg-blue-500/20 px-1.5 py-0.5 rounded text-blue-300">P: 1.2%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom status indicator */}
        <div className="mt-4 flex items-center justify-center gap-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-xs text-green-200 font-medium">Optimal Performance</span>
        </div>
      </div>

      {/* Floating particles effect */}
      <div className="absolute top-6 right-6 w-1 h-1 bg-green-400/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-ping"></div>
      <div className="absolute bottom-6 left-6 w-1 h-1 bg-emerald-400/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-ping" style={{ animationDelay: '0.3s' }}></div>

      {/* Fertilizer Composition Popup */}
      {showFertilizerInfo && (
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 rounded-3xl">
          <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-md rounded-2xl p-4 sm:p-6 max-w-sm w-full mx-2 sm:mx-4 border border-blue-400/30 max-h-[80vh] overflow-y-auto mobile-popup">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Droplets className="w-5 h-5 text-blue-400" />
                <h3 className="text-white font-bold text-lg">Composition du Fertilisant</h3>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowFertilizerInfo(false);
                }}
                className="text-white/60 hover:text-white text-xl mobile-button mobile-touch-target"
              >
                ×
              </button>
            </div>

            <div className="space-y-3">
              {Object.entries(fertilizerComposition).map(([key, nutrient]) => (
                <div key={key} className="flex items-center justify-between p-3 bg-white/10 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    <span className="text-white text-sm font-medium">{nutrient.label}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-blue-300 font-bold">
                      {nutrient.value}{nutrient.unit}
                    </span>
                    <div className="text-xs text-blue-200">{nutrient.quality}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 p-3 bg-green-500/10 rounded-lg border border-green-400/30">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-200 font-semibold text-sm">Qualité du Fertilisant</span>
              </div>
              <p className="text-green-100 text-xs">
                Fertilisant organique de haute qualité, riche en azote et matière organique. 
                Idéal pour l'agriculture biologique et durable.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EfficiencyCard;