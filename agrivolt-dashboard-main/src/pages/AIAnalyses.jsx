import React, { useState } from "react";
import { 
  Brain, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  BarChart3, 
  PieChart,
  Activity,
  Zap,
  Target,
  Lightbulb,
  ShieldCheck,
  DollarSign,
  Cpu,
  Leaf,
  Database,
  Wifi,
  Recycle,
  Thermometer,
  Droplets,
  Wind,
  Sun,
  Settings,
  Globe,
  BarChart
} from "lucide-react";

const AIAnalyses = () => {
  const [selectedAnalysis, setSelectedAnalysis] = useState(null);
  const [isPopupVisible, setIsPopupVisible] = useState(false);

  // AI System Overview Data
  const aiSystemOverview = {
    title: "AgriVolt AI System",
    description: "Advanced AI system optimizing agricultural waste management and renewable energy production through predictive analysis and automated process control.",
    keyMetrics: [
      { label: "System Efficiency", value: "94.2%", trend: "+2.1%" },
      { label: "Prediction Accuracy", value: "97.8%", trend: "+0.5%" },
      { label: "Energy Optimization", value: "23.5%", trend: "+3.2%" },
      { label: "Waste Reduction", value: "18.7%", trend: "+1.8%" }
    ]
  };

  // AI Functions Data
  const aiFunctions = [
    {
      id: 1,
      title: "Predictive Analysis for Waste Management",
      icon: BarChart3,
      status: "active",
      description: "AI predicts waste type and quantity using historical data, seasonal patterns, and external factors.",
      features: [
        "Historical data analysis",
        "Seasonal pattern recognition",
        "Weather impact prediction",
        "Crop cycle optimization",
        "Waste volume forecasting"
      ],
      metrics: [
        { label: "Prediction Accuracy", value: "96.3%" },
        { label: "Waste Forecast Range", value: "±5.2%" },
        { label: "Seasonal Accuracy", value: "94.7%" }
      ],
      recommendations: [
        "Increase data collection frequency for better accuracy",
        "Implement real-time weather integration",
        "Expand historical dataset to 5+ years"
      ]
    },
    {
      id: 2,
      title: "Renewable Energy Generation Optimization",
      icon: Zap,
      status: "active",
      description: "AI monitors input/output systems and optimizes energy production through machine learning algorithms.",
      features: [
        "Real-time input/output monitoring",
        "Machine learning optimization",
        "Temperature parameter adjustment",
        "Waste composition optimization",
        "Energy storage timing prediction"
      ],
      metrics: [
        { label: "Energy Efficiency", value: "89.4%" },
        { label: "Optimization Improvement", value: "+23.5%" },
        { label: "Storage Efficiency", value: "92.1%" }
      ],
      recommendations: [
        "Implement advanced ML algorithms for temperature control",
        "Optimize waste composition ratios",
        "Enhance energy storage prediction models"
      ]
    },
    {
      id: 3,
      title: "Automated Process Control",
      icon: Settings,
      status: "active",
      description: "AI controls waste input flow and adjusts mechanical/chemical processes for optimal conversion.",
      features: [
        "Automated waste input control",
        "Storage level monitoring",
        "Weather-based processing",
        "Mechanical process adjustment",
        "Chemical process optimization"
      ],
      metrics: [
        { label: "Automation Level", value: "87.3%" },
        { label: "Process Efficiency", value: "91.6%" },
        { label: "Error Reduction", value: "76.8%" }
      ],
      recommendations: [
        "Implement advanced control algorithms",
        "Enhance sensor integration",
        "Optimize process timing algorithms"
      ]
    },
    {
      id: 4,
      title: "Environmental Impact Monitoring",
      icon: Globe,
      status: "active",
      description: "AI analyzes environmental data to assess impact and predict risks for sustainable operations.",
      features: [
        "Soil health monitoring",
        "Water quality analysis",
        "Greenhouse gas tracking",
        "Environmental risk prediction",
        "Impact mitigation recommendations"
      ],
      metrics: [
        { label: "Environmental Score", value: "8.7/10" },
        { label: "Risk Prediction Accuracy", value: "93.2%" },
        { label: "Impact Reduction", value: "34.6%" }
      ],
      recommendations: [
        "Expand environmental sensor network",
        "Implement advanced risk modeling",
        "Enhance real-time monitoring capabilities"
      ]
    },
    {
      id: 5,
      title: "Data-Driven Decision Making",
      icon: Database,
      status: "active",
      description: "AI provides actionable insights and recommendations based on real-time and historical data analysis.",
      features: [
        "Real-time data analysis",
        "Historical trend analysis",
        "Stakeholder reporting",
        "Predictive insights",
        "Actionable recommendations"
      ],
      metrics: [
        { label: "Data Processing Speed", value: "2.3s" },
        { label: "Insight Accuracy", value: "95.1%" },
        { label: "Decision Support", value: "89.7%" }
      ],
      recommendations: [
        "Implement advanced analytics dashboard",
        "Enhance real-time data processing",
        "Improve recommendation algorithms"
      ]
    },
    {
      id: 6,
      title: "IoT Systems Integration",
      icon: Wifi,
      status: "active",
      description: "AI integrates with IoT devices and sensors for seamless data collection and real-time process adjustments.",
      features: [
        "IoT device integration",
        "Sensor data collection",
        "Real-time communication",
        "Automated adjustments",
        "Device coordination"
      ],
      metrics: [
        { label: "IoT Connectivity", value: "98.4%" },
        { label: "Data Collection Rate", value: "99.1%" },
        { label: "Response Time", value: "0.8s" }
      ],
      recommendations: [
        "Expand IoT sensor network",
        "Implement edge computing",
        "Enhance device communication protocols"
      ]
    }
  ];

  // Real-time Monitoring Data
  const realTimeData = {
    wasteProcessing: {
      current: 245,
      target: 300,
      efficiency: 81.7,
      trend: "increasing"
    },
    energyProduction: {
      current: 18.7,
      target: 22.0,
      efficiency: 85.0,
      trend: "stable"
    },
    environmentalImpact: {
      co2Reduction: 2.3,
      waterQuality: 8.9,
      soilHealth: 7.8,
      trend: "improving"
    }
  };

  const openPopup = (analysis) => {
    setSelectedAnalysis(analysis);
    setIsPopupVisible(true);
  };

  const closePopup = () => {
    setSelectedAnalysis(null);
    setIsPopupVisible(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-400';
      case 'warning': return 'text-yellow-400';
      case 'critical': return 'text-red-400';
      default: return 'text-blue-400';
    }
  };

  const getStatusBg = (status) => {
    switch (status) {
      case 'active': return 'bg-green-500/20';
      case 'warning': return 'bg-yellow-500/20';
      case 'critical': return 'bg-red-500/20';
      default: return 'bg-blue-500/20';
    }
  };

  return (
    <div className="space-y-6 pr-2">
      {/* AI System Overview Header */}
      <div className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-500/20 to-blue-500/20">
              <Brain className="w-10 h-10 text-purple-400" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">{aiSystemOverview.title}</h1>
              <p className="text-green-200 text-lg">{aiSystemOverview.description}</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-green-200">System Status</div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-white font-semibold">Operational</span>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          {aiSystemOverview.keyMetrics.map((metric, index) => (
            <div key={index} className="bg-white/5 p-4 rounded-xl">
              <div className="text-white font-bold text-2xl">{metric.value}</div>
              <div className="text-green-200 text-sm">{metric.label}</div>
              <div className="text-green-400 text-xs mt-1">{metric.trend}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Real-time Monitoring Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
          <div className="flex items-center gap-3 mb-4">
            <Recycle className="w-6 h-6 text-green-400" />
            <h3 className="text-white font-bold text-lg">Waste Processing</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-white/70">Current: {realTimeData.wasteProcessing.current} kg</span>
              <span className="text-green-400 font-semibold">{realTimeData.wasteProcessing.efficiency}%</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-green-400 to-emerald-400 h-2 rounded-full transition-all duration-1000"
                style={{ width: `${realTimeData.wasteProcessing.efficiency}%` }}
              ></div>
            </div>
            <div className="text-xs text-green-200">Target: {realTimeData.wasteProcessing.target} kg</div>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
          <div className="flex items-center gap-3 mb-4">
            <Zap className="w-6 h-6 text-yellow-400" />
            <h3 className="text-white font-bold text-lg">Energy Production</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-white/70">Current: {realTimeData.energyProduction.current} kWh</span>
              <span className="text-yellow-400 font-semibold">{realTimeData.energyProduction.efficiency}%</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-yellow-400 to-orange-400 h-2 rounded-full transition-all duration-1000"
                style={{ width: `${realTimeData.energyProduction.efficiency}%` }}
              ></div>
            </div>
            <div className="text-xs text-yellow-200">Target: {realTimeData.energyProduction.target} kWh</div>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
          <div className="flex items-center gap-3 mb-4">
            <Globe className="w-6 h-6 text-blue-400" />
            <h3 className="text-white font-bold text-lg">Environmental Impact</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-white/70">CO₂ Reduction: {realTimeData.environmentalImpact.co2Reduction} tons</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/70">Water Quality: {realTimeData.environmentalImpact.waterQuality}/10</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/70">Soil Health: {realTimeData.environmentalImpact.soilHealth}/10</span>
            </div>
          </div>
        </div>
      </div>

      {/* AI Functions Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {aiFunctions.map((function_) => {
          const IconComponent = function_.icon;
          const statusColor = getStatusColor(function_.status);
          const statusBg = getStatusBg(function_.status);

          return (
            <div
              key={function_.id}
              className="group relative bg-white/10 backdrop-blur-md p-6 rounded-2xl cursor-pointer hover:bg-white/15 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300 ease-in-out transform hover:scale-[1.02] border border-white/20 hover:border-purple-400/30 overflow-hidden"
              onClick={() => openPopup(function_)}
            >
              {/* Background gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              {/* Content */}
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 group-hover:from-purple-400/30 group-hover:to-blue-400/30 transition-all duration-300 shadow-lg group-hover:shadow-purple-500/25">
                      <IconComponent size={22} className="text-purple-400 group-hover:text-purple-300 transition-colors duration-300" />
                    </div>
                    <h3 className="text-white text-lg font-semibold group-hover:text-purple-100 transition-colors duration-300 leading-tight">{function_.title}</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className={`px-3 py-1 rounded-full text-xs font-medium ${statusBg} ${statusColor}`}>
                      {function_.status.charAt(0).toUpperCase() + function_.status.slice(1)}
                    </div>
                    <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                      <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>

                <p className="text-green-200 text-sm mb-4 flex-1">{function_.description}</p>

                {/* Key Metrics Preview */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {function_.metrics.slice(0, 3).map((metric, index) => (
                    <div key={index} className="bg-white/5 p-2 rounded-lg text-center">
                      <div className="text-white text-sm font-semibold">{metric.value}</div>
                      <div className="text-xs text-white/70">{metric.label}</div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between text-sm text-white/70">
                  <span className="flex items-center gap-1">
                    <Activity className="w-4 h-4" />
                    <span>View Details</span>
                  </span>
                  <span className="text-xs text-white/50">Click to expand</span>
                </div>
              </div>

              {/* Floating particles effect */}
              <div className="absolute top-4 right-4 w-1 h-1 bg-purple-400/30 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-ping"></div>
              <div className="absolute bottom-4 left-4 w-1 h-1 bg-blue-400/30 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-ping" style={{ animationDelay: '0.5s' }}></div>
            </div>
          );
        })}
      </div>

      {/* Detailed Popup */}
      {isPopupVisible && selectedAnalysis && (
        <div className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-lg flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-br from-[#1c3d1b] to-[#1f7c22] p-8 rounded-3xl shadow-2xl max-w-4xl w-full relative border border-white/20 animate-slideIn max-h-[90vh] overflow-y-auto">
            <button
              onClick={closePopup}
              className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors duration-200 mobile-button mobile-touch-target"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20">
                {selectedAnalysis.icon && <selectedAnalysis.icon size={24} className="text-purple-400" />}
              </div>
              <h2 className="text-2xl font-bold text-white">{selectedAnalysis.title}</h2>
            </div>

            <p className="text-green-200 mb-6">{selectedAnalysis.description}</p>

            {/* Features Section */}
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-white mb-3">Key Features:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {selectedAnalysis.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 bg-white/5 p-3 rounded-lg">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span className="text-white text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Metrics Section */}
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-white mb-3">Performance Metrics:</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {selectedAnalysis.metrics.map((metric, index) => (
                  <div key={index} className="bg-white/5 p-4 rounded-xl text-center">
                    <div className="text-2xl font-bold text-white mb-1">{metric.value}</div>
                    <div className="text-green-200 text-sm">{metric.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommendations Section */}
            {selectedAnalysis.recommendations && (
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-white mb-3">AI Recommendations:</h3>
                <div className="bg-blue-500/10 rounded-xl p-4 border border-blue-400/30">
                  <ul className="space-y-2">
                    {selectedAnalysis.recommendations.map((rec, index) => (
                      <li key={index} className="text-blue-200 text-sm flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0"></span>
                        {rec}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AIAnalyses;