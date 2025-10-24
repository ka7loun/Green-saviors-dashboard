import "./App.css";
import Sidenav from "./components/sidenav/Sidenav";
import TopBanner from "./components/TopBanner";
import Dashboard from "./pages/Dashboard";
import AIAnalyses from "./pages/AIAnalyses";
import CarbonFootprint from "./pages/CarbonFootprint";
import AgentAI from "./components/agentai/AgentAI";
import ContactUsForm from "./components/contactus/ContactUs";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./contexts/AuthContext";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";


function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="w-full min-h-screen">
          <div className="w-full h-full bg-gradient-to-br from-[#1c3d1b] via-[#1d4a1c] to-[#1f7c22] overflow-hidden">
            <ProtectedRoute>
              <div className="grid grid-cols-1 lg:grid-cols-7 gap-4 lg:gap-6 p-4 lg:p-6 min-h-screen">
                {/* Sidebar - Hidden on mobile, shown on desktop */}
                <div className="hidden lg:block lg:col-span-1">
                  <div className="sticky top-6">
                    <Sidenav />
                  </div>
                </div>
                
                {/* Main Content */}
                <div className="col-span-1 lg:col-span-6">
                  <div className="h-full flex flex-col space-y-4 lg:space-y-6">
                    <div>
                      <TopBanner />
                    </div>
                    <div
                      className="flex-1 overflow-y-auto custom-scrollbar pb-20 lg:pb-0 mobile-scroll"
                      style={{
                        "--scrollbar-width": "4px",
                        "--scrollbar-track": "transparent",
                        "--scrollbar-thumb": "rgba(255, 255, 255, 0.2)",
                        "--scrollbar-thumb-hover": "rgba(255, 255, 255, 0.4)",
                      }}
                    >
                      <div className="page-enter">
                        <Routes>
                          <Route path="/" element={<Dashboard />} />
                          <Route path="/ai-analyses" element={<AIAnalyses />} />
                          <Route path="/carbon-footprint" element={<CarbonFootprint />} />
                          <Route path="/agent" element={<AgentAI />} />
                        </Routes>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Mobile Navigation - Fixed at bottom on mobile */}
              <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/10 backdrop-blur-md border-t border-white/20 p-3 z-40">
                <div className="flex justify-around">
                  {[
                    { path: "/", icon: "🏠", label: "Home", active: true },
                    { path: "/ai-analyses", icon: "🧠", label: "AI", active: false },
                    { path: "/carbon-footprint", icon: "🌱", label: "Carbon", active: false },
                    { path: "/agent", icon: "🤖", label: "Agent", active: false }
                  ].map((item) => (
                    <a
                      key={item.path}
                      href={item.path}
                      className={`flex flex-col items-center gap-1 p-3 rounded-xl transition-all duration-300 mobile-nav-item mobile-touch-target ${
                        item.active 
                          ? 'bg-green-500/20 text-green-400' 
                          : 'text-white/70 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      <span className="text-2xl">{item.icon}</span>
                      <span className="text-xs font-medium">{item.label}</span>
                      {item.active && (
                        <div className="w-1 h-1 bg-green-400 rounded-full"></div>
                      )}
                    </a>
                  ))}
                </div>
              </div>
            </ProtectedRoute>
          </div>
        </div>
      </Router>
    </AuthProvider>
  );
}


export default App;
