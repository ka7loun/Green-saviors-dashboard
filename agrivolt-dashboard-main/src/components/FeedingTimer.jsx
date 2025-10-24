import React, { useState, useEffect } from "react";

const FeedingTimer = () => {
  const [time, setTime] = useState(4 * 3600 + 24 * 60 + 37); // 4:24:37 in seconds

  useEffect(() => {
    const timer = setInterval(() => {
      setTime((prevTime) => (prevTime > 0 ? prevTime - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours}:${minutes.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const progress = ((4 * 3600 + 24 * 60 + 37 - time) / (4 * 3600 + 24 * 60 + 37)) * 100;

  return (
    <div className="xl:max-w-sm w-full mx-auto bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-2xl border border-white/20 hover:border-white/30 transition-all duration-300">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-xl bg-gradient-to-r from-green-500/20 to-emerald-500/20">
          <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h2 className="text-white text-xl font-bold">Next Feeding Timer</h2>
      </div>

      {/* Timer Circle with Progress */}
      <div className="relative w-36 h-36 mx-auto mb-6">
        <svg className="w-36 h-36 transform -rotate-90" viewBox="0 0 36 36">
          <path
            d="M18 2.0845
              a 15.9155 15.9155 0 0 1 0 31.831
              a 15.9155 15.9155 0 0 1 0 -31.831"
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="2"
          />
          <path
            d="M18 2.0845
              a 15.9155 15.9155 0 0 1 0 31.831
              a 15.9155 15.9155 0 0 1 0 -31.831"
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="2"
            strokeDasharray={`${progress}, 100`}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl font-bold text-white">{formatTime(time)}</div>
            <div className="text-xs text-green-200">remaining</div>
          </div>
        </div>
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22c55e" />
            <stop offset="100%" stopColor="#16a34a" />
          </linearGradient>
        </defs>
      </div>

      {/* Info List */}
      <div className="space-y-4 text-white text-sm">
        <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
          <span className="font-medium text-green-200">Substrate Type:</span>
          <span className="text-white">Organic Waste Mix</span>
        </div>

        <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
          <span className="font-medium text-green-200">Required Amount:</span>
          <span className="text-white font-semibold">5.2 Kg</span>
        </div>

        <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
          <span className="font-medium text-green-200">Water Addition:</span>
          <span className="text-white font-semibold">2.1 L</span>
        </div>

        <div className="pt-3 border-t border-white/20">
          <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
            <span className="font-medium text-green-200">Last pH Reading:</span>
            <span className="text-white font-semibold">7.1</span>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 text-emerald-400 pt-2 bg-green-500/10 rounded-lg p-3">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="font-medium">✓ Safe to Feed</span>
        </div>
      </div>
    </div>
  );
};

export default FeedingTimer;
