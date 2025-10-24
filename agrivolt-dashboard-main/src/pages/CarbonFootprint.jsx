import React, { useState, useEffect } from "react";
import { 
  Leaf, 
  Calculator, 
  TrendingDown, 
  TreePine, 
  Factory, 
  Car, 
  Home,
  Zap,
  Droplets,
  Recycle,
  Award,
  BarChart3,
  PieChart,
  Target,
  CheckCircle
} from "lucide-react";

const CarbonFootprint = () => {
  const [inputs, setInputs] = useState({
    biogasProduction: 24.5, // L/day
    electricityGenerated: 0, // kWh/day
    fertilizerProduced: 15, // kg/day
    wasteDiverted: 50, // kg/day
    transportation: 0, // km/day
    systemEfficiency: 92 // %
  });

  const [calculations, setCalculations] = useState({
    co2Reduced: 0,
    treesEquivalent: 0,
    carMilesOffset: 0,
    electricityOffset: 0,
    totalSavings: 0
  });

  const [timeframe, setTimeframe] = useState('daily'); // daily, monthly, yearly

  // Carbon footprint calculations
  useEffect(() => {
    const calculateFootprint = () => {
      const multiplier = timeframe === 'daily' ? 1 : timeframe === 'monthly' ? 30 : 365;
      
      // Biogas CO2 reduction (1 m³ biogas ≈ 2.5 kg CO2 equivalent)
      const biogasCO2 = (inputs.biogasProduction / 1000) * 2.5 * multiplier;
      
      // Electricity generation CO2 offset (1 kWh ≈ 0.4 kg CO2)
      const electricityCO2 = inputs.electricityGenerated * 0.4 * multiplier;
      
      // Fertilizer production CO2 offset (1 kg organic fertilizer ≈ 0.1 kg CO2)
      const fertilizerCO2 = inputs.fertilizerProduced * 0.1 * multiplier;
      
      // Waste diversion CO2 reduction (1 kg organic waste ≈ 0.3 kg CO2)
      const wasteCO2 = inputs.wasteDiverted * 0.3 * multiplier;
      
      // Transportation offset (1 km ≈ 0.2 kg CO2)
      const transportCO2 = inputs.transportation * 0.2 * multiplier;
      
      const totalCO2 = biogasCO2 + electricityCO2 + fertilizerCO2 + wasteCO2 + transportCO2;
      
      setCalculations({
        co2Reduced: totalCO2,
        treesEquivalent: totalCO2 / 22, // 1 tree absorbs ~22 kg CO2/year
        carMilesOffset: totalCO2 / 0.4, // 1 mile ≈ 0.4 kg CO2
        electricityOffset: totalCO2 / 0.4, // 1 kWh ≈ 0.4 kg CO2
        totalSavings: totalCO2 * 0.05 // $0.05 per kg CO2 saved
      });
    };

    calculateFootprint();
  }, [inputs, timeframe]);

  const handleInputChange = (field, value) => {
    setInputs(prev => ({
      ...prev,
      [field]: parseFloat(value) || 0
    }));
  };

  const formatNumber = (num) => {
    return num.toFixed(2);
  };

  const getTimeframeLabel = () => {
    switch (timeframe) {
      case 'daily': return 'per day';
      case 'monthly': return 'per month';
      case 'yearly': return 'per year';
      default: return 'per day';
    }
  };

  const impactCards = [
    {
      title: "CO₂ Reduced",
      value: `${formatNumber(calculations.co2Reduced)} kg`,
      subtitle: getTimeframeLabel(),
      icon: Leaf,
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-green-500/20",
      borderColor: "border-green-500/30"
    },
    {
      title: "Trees Equivalent",
      value: `${formatNumber(calculations.treesEquivalent)} trees`,
      subtitle: "CO₂ absorption",
      icon: TreePine,
      color: "from-green-600 to-green-700",
      bgColor: "bg-green-600/20",
      borderColor: "border-green-600/30"
    },
    {
      title: "Car Miles Offset",
      value: `${formatNumber(calculations.carMilesOffset)} miles`,
      subtitle: "driving avoided",
      icon: Car,
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-500/20",
      borderColor: "border-blue-500/30"
    },
    {
      title: "Electricity Offset",
      value: `${formatNumber(calculations.electricityOffset)} kWh`,
      subtitle: "clean energy",
      icon: Zap,
      color: "from-yellow-500 to-orange-500",
      bgColor: "bg-yellow-500/20",
      borderColor: "border-yellow-500/30"
    }
  ];

  const inputFields = [
    {
      id: 'biogasProduction',
      label: 'Biogas Production',
      value: inputs.biogasProduction,
      unit: 'L/day',
      icon: Droplets,
      description: 'Daily biogas production volume'
    },
    {
      id: 'electricityGenerated',
      label: 'Electricity Generated',
      value: inputs.electricityGenerated,
      unit: 'kWh/day',
      icon: Zap,
      description: 'Electricity generated from biogas'
    },
    {
      id: 'fertilizerProduced',
      label: 'Fertilizer Produced',
      value: inputs.fertilizerProduced,
      unit: 'kg/day',
      icon: Recycle,
      description: 'Organic fertilizer produced'
    },
    {
      id: 'wasteDiverted',
      label: 'Waste Diverted',
      value: inputs.wasteDiverted,
      unit: 'kg/day',
      icon: Factory,
      description: 'Organic waste diverted from landfill'
    },
    {
      id: 'transportation',
      label: 'Transportation Offset',
      value: inputs.transportation,
      unit: 'km/day',
      icon: Car,
      description: 'Transportation emissions avoided'
    },
    {
      id: 'systemEfficiency',
      label: 'System Efficiency',
      value: inputs.systemEfficiency,
      unit: '%',
      icon: Target,
      description: 'Overall system efficiency'
    }
  ];

  return (
    <div className="space-y-6 pr-2">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-4 rounded-2xl bg-gradient-to-r from-green-500/20 to-emerald-500/20">
              <Leaf className="w-10 h-10 text-green-400" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Carbon Footprint Calculator</h1>
              <p className="text-green-200 text-lg">Track your environmental impact and savings</p>
            </div>
          </div>
          
          {/* Timeframe Selector */}
          <div className="flex bg-white/10 rounded-xl p-1 border border-white/20">
            {['daily', 'monthly', 'yearly'].map((period) => (
              <button
                key={period}
                onClick={() => setTimeframe(period)}
                className={`px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-300 ${
                  timeframe === period
                    ? 'bg-green-500 text-white shadow-lg shadow-green-500/25'
                    : 'text-green-200 hover:text-white hover:bg-white/10'
                }`}
              >
                {period.charAt(0).toUpperCase() + period.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Impact Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {impactCards.map((card, index) => {
          const IconComponent = card.icon;
          return (
            <div
              key={index}
              className={`${card.bgColor} ${card.borderColor} border rounded-2xl p-6 backdrop-blur-md`}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-3 rounded-xl bg-gradient-to-r ${card.color} bg-opacity-20`}>
                  <IconComponent className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white">{card.title}</h3>
              </div>
              <div className="text-3xl font-bold text-white mb-1">{card.value}</div>
              <div className="text-green-200 text-sm">{card.subtitle}</div>
            </div>
          );
        })}
      </div>

      {/* Input Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Fields */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
          <div className="flex items-center gap-3 mb-6">
            <Calculator className="w-6 h-6 text-blue-400" />
            <h2 className="text-xl font-semibold text-white">System Parameters</h2>
          </div>
          
          <div className="space-y-4">
            {inputFields.map((field) => {
              const IconComponent = field.icon;
              return (
                <div key={field.id} className="space-y-2">
                  <label className="flex items-center gap-2 text-white font-medium">
                    <IconComponent className="w-4 h-4 text-green-400" />
                    {field.label}
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={field.value}
                      onChange={(e) => handleInputChange(field.id, e.target.value)}
                      className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-green-200 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-200"
                      placeholder={`Enter ${field.label.toLowerCase()}`}
                    />
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-200 text-sm">
                      {field.unit}
                    </div>
                  </div>
                  <p className="text-green-200 text-xs">{field.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Results & Charts */}
        <div className="space-y-6">
          {/* Total Savings */}
          <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-2xl p-6 border border-green-500/30">
            <div className="flex items-center gap-3 mb-4">
              <Award className="w-6 h-6 text-green-400" />
              <h3 className="text-lg font-semibold text-white">Total Environmental Savings</h3>
            </div>
            <div className="text-4xl font-bold text-white mb-2">
              ${formatNumber(calculations.totalSavings)}
            </div>
            <div className="text-green-200 text-sm">
              Estimated savings {getTimeframeLabel()}
            </div>
          </div>

          {/* CO2 Reduction Chart */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
            <div className="flex items-center gap-3 mb-4">
              <BarChart3 className="w-6 h-6 text-blue-400" />
              <h3 className="text-lg font-semibold text-white">CO₂ Reduction Breakdown</h3>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-white">Biogas Production</span>
                <span className="text-green-400 font-semibold">
                  {formatNumber((inputs.biogasProduction / 1000) * 2.5 * (timeframe === 'daily' ? 1 : timeframe === 'monthly' ? 30 : 365))} kg
                </span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-green-400 to-emerald-400 h-2 rounded-full"
                  style={{ width: '40%' }}
                ></div>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-white">Waste Diversion</span>
                <span className="text-blue-400 font-semibold">
                  {formatNumber(inputs.wasteDiverted * 0.3 * (timeframe === 'daily' ? 1 : timeframe === 'monthly' ? 30 : 365))} kg
                </span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-blue-400 to-cyan-400 h-2 rounded-full"
                  style={{ width: '30%' }}
                ></div>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-white">Fertilizer Production</span>
                <span className="text-yellow-400 font-semibold">
                  {formatNumber(inputs.fertilizerProduced * 0.1 * (timeframe === 'daily' ? 1 : timeframe === 'monthly' ? 30 : 365))} kg
                </span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-yellow-400 to-orange-400 h-2 rounded-full"
                  style={{ width: '20%' }}
                ></div>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-white">Electricity Generation</span>
                <span className="text-purple-400 font-semibold">
                  {formatNumber(inputs.electricityGenerated * 0.4 * (timeframe === 'daily' ? 1 : timeframe === 'monthly' ? 30 : 365))} kg
                </span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-purple-400 to-pink-400 h-2 rounded-full"
                  style={{ width: '10%' }}
                ></div>
              </div>
            </div>
          </div>

          {/* Environmental Impact */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
            <div className="flex items-center gap-3 mb-4">
              <PieChart className="w-6 h-6 text-purple-400" />
              <h3 className="text-lg font-semibold text-white">Environmental Impact</h3>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-white">Reduces landfill waste</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-white">Produces renewable energy</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-white">Creates organic fertilizer</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-white">Reduces methane emissions</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-white">Supports circular economy</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarbonFootprint;
