import React, { useState } from "react";
import ValueCard from "../components/ValueCard";
import BiogasEfficiency from "../components/BiogasEfficiency";
import BiogasProduction from "../components/BiogasProduction";
import FeedingTimer from "../components/FeedingTimer";
import PopupDetails from "../components/popupdetails/PopupDetails";
import { Gauge, ChartColumnIncreasing, Battery } from "lucide-react";
import EfficiencyCard from "../components/EfficiencyCard";

const Dashboard = () => {
  const [selectedCard, setSelectedCard] = useState(null); // Tracks the selected card
  const [isPopupVisible, setIsPopupVisible] = useState(false); // Tracks popup visibility

  const handleCardClick = (cardDetails) => {
    setSelectedCard(cardDetails); // Set the clicked card's details
    setIsPopupVisible(true); // Show the popup
  };

  const closePopup = () => {
    setSelectedCard(null);
    setIsPopupVisible(false); // Hide the popup
  };

  const valueCardsData = [
    {
      title: "Daily Biogas Production",
      value: "24.5 L",
      change: "-5% vs Yesterday",
      positive: false,
      trend: "decreasing",
      details: [
        { label: "Target Range", value: "20-30 L/day" },
        { label: "Peak Hours", value: "10:00 AM - 2:00 PM" },
        { label: "System Load", value: "85%" },
      ],
      icon: Gauge,
      factors: [
        { label: "Temperature", value: "37°C (Optimal)" },
        { label: "pH Level", value: "7.2" },
        { label: "Substrate Mix Quality", value: "Good" },
        { label: "Mixing Frequency", value: "Every 4 hours" },
      ],
      recommendations: "Consider increasing feed rate to optimize production",
    },

    // Monthly Production Popup
    {
      title: "Monthly Biogas Production",
      value: "725 L",
      change: "+8% vs Last Month",
      positive: true,
      trend: "increasing",
      details: [
        { label: "Monthly Target", value: "700 L" },
        { label: "Daily Average", value: "24.2 L" },
        { label: "Peak Day", value: "December 15 (29.5 L)" },
      ],
      icon: ChartColumnIncreasing,
      trends: [
        "Consistent upward trend",
        "Above seasonal average",
        "Operating at 92% of capacity",
      ],
      forecast: "Expected 5% increase next month based on trends",
    },

    // System Health Popup
    {
      title: "System Health Status",
      value: "Optimal",
      change: "No recent issues",
      positive: true,
      trend: "stable",
      parameters: [
        { label: "Pressure", value: "1.2 bar (Normal)" },
        { label: "Temperature", value: "37°C (Optimal)" },
        { label: "pH Level", value: "7.2 (Stable)" },
        { label: "Gas Quality", value: "92% (Above Standard)" },
      ],
      icon: Battery,
      maintenance: {
        lastCheck: "December 20, 2024",
        nextDue: "January 5, 2025",
        status: "All components operational",
      },
      alerts: "No active warnings",
    },
  ];

  const efficiencyCard = {
    title: "Biogas/Fertilizer Efficiency",
    biogas: "92% ",
    fertilizer: "61%",
    change: "+2% vs Last Month",
    positive: true,
    details: [
      { label: "Industry Standard", value: "85-90%" },
      { label: "Energy Content", value: "6.5 kWh/m³" },
      { label: "Methane Content", value: "65%" },
    ],
    composition: [
      { label: "pH Level", value: "7.2" },
      { label: "VFA/alkalinity ratio", value: "27%" },
    ],
    fertilizerComposition: [
      { label: "Azote (N)", value: "2.8%", quality: "Élevé" },
      { label: "Phosphore (P)", value: "1.2%", quality: "Moyen" },
      { label: "Potassium (K)", value: "0.9%", quality: "Bon" },
      { label: "Matière Organique", value: "45%", quality: "Très Élevé" },
      { label: "pH", value: "7.1", quality: "Optimal" },
      { label: "Humidité", value: "65%", quality: "Idéal" },
    ],
    fertilizerQuality: {
      overall: "Haute Qualité",
      description: "Fertilisant organique riche en azote et matière organique, idéal pour l'agriculture biologique et durable.",
      benefits: [
        "Améliore la structure du sol",
        "Augmente la rétention d'eau",
        "Stimule l'activité microbienne",
        "Réduit l'érosion",
      ]
    },
    optimization: [
      "Optimal temperature maintained",
      "Regular substrate mixing",
      "Balanced feedstock composition",
    ],
    economicImpact: "Currently saving 15% on energy costs",
  };

  return (
    <div className="space-y-6 pr-2">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white mb-2">Welcome to AgriVolt Dashboard</h1>
            <p className="text-green-200">Monitor your biogas system performance in real-time</p>
          </div>
          <div className="text-right">
            <div className="text-sm text-green-200">Last Updated</div>
            <div className="text-white font-semibold">{new Date().toLocaleTimeString()}</div>
          </div>
        </div>
      </div>

      {/* Main Cards Grid */}
      <div className="grid grid-cols-12 gap-4 lg:gap-6">
        <div className="lg:col-span-5 col-span-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5 mb-4 lg:mb-5 card-grid">
            {valueCardsData.map((card, index) => (
              <div key={index} className="card-enter">
                <ValueCard
                  title={card.title}
                  value={card.value}
                  change={card.change}
                  positive={card.positive}
                  Icon={card.icon}
                  onClick={() => handleCardClick(card)}
                />
              </div>
            ))}
          </div>
          <div className="card-enter" style={{ animationDelay: '0.5s' }}>
            <EfficiencyCard onClick={() => handleCardClick(efficiencyCard)} />
          </div>
        </div>
        <div className="lg:col-span-7 col-span-12">
          <BiogasEfficiency />
        </div>
      </div>

      {/* Charts and Timer Section */}
      <div className="grid grid-cols-12 gap-4 lg:gap-6">
        <div className="lg:col-span-9 col-span-12">
          <BiogasProduction />
        </div>
        <div className="lg:col-span-3 col-span-12">
          <FeedingTimer />
        </div>
      </div>

      {/* Popup Component */}
      {isPopupVisible && (
        <PopupDetails
          details={selectedCard}
          onClose={closePopup}
        />
      )}
    </div>
  );
};

export default Dashboard;
