import React, { PureComponent } from "react";
import {
  BarChart,
  Bar,
  Rectangle,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  {
    name: "22",
    CO2: 53,
    CH4: 46,
  },
  {
    name: "23",
    CO2: 51,
    CH4: 48,
  },
  {
    name: "24",
    CO2: 49,
    CH4: 50,
  },
  {
    name: "25",
    CO2: 46,
    CH4: 53,
  },
  {
    name: "26",
    CO2: 45,
    CH4: 54,
  },
  {
    name: "27",
    CO2: 38,
    CH4: 61,
  },
  {
    name: "28",
    CO2: 45,
    CH4: 54,
  },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 rounded-lg shadow-lg">
        <p className="text-lg">
          <strong>CH4:</strong> {payload[0].value.toFixed(0)}%{" "}
        </p>
        <p className="text-lg">
          <strong>CO2:</strong> {payload[1].value.toFixed(0)}%{" "}
        </p>

        <p
          className={
            payload[0].value - payload[1].value > 0
              ? "text-sm text-green-400"
              : "text-sm text-red-400"
          }
        >
          Process efficiency{" "}
          {50 +
            payload[0].value.toFixed(0) / 1 -
            payload[1].value.toFixed(0) / 4}
          %
        </p>
      </div>
    );
  }
  return null;
};

const BiogasEfficiency = () => {
  return (
    <div className="w-full h-[369px] p-6 pb-24 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 hover:border-white/30 transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-xl font-bold text-white mb-1">Biogas Composition</h1>
          <p className="text-green-200 text-sm">from 22 - 28 Dec, 2024</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-green-400 to-emerald-400"></div>
            <span className="text-white text-sm">CH4</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400"></div>
            <span className="text-white text-sm">CO2</span>
          </div>
        </div>
      </div>
      
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{
            top: 10,
            right: 30,
            left: 20,
            bottom: 10,
          }}
          barSize={25}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis 
            dataKey="name" 
            stroke="white"
            opacity={0.7}
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            domain={[0, 75]}
            ticks={[0, 25, 50, 75]}
            tickFormatter={(value) => `${value}%`}
            stroke="white"
            opacity={0.7}
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend 
            wrapperStyle={{
              color: "white",
              paddingTop: "10px",
            }}
          />
          <Bar
            dataKey="CH4"
            fill="url(#ch4Gradient)"
            radius={[4, 4, 0, 0]}
            activeBar={<Rectangle fill="url(#ch4Gradient)" stroke="none" />}
          />
          <Bar
            dataKey="CO2"
            fill="url(#co2Gradient)"
            radius={[4, 4, 0, 0]}
            activeBar={<Rectangle fill="url(#co2Gradient)" stroke="none" />}
          />
          
          {/* Gradient definitions */}
          <defs>
            <linearGradient id="ch4Gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22c55e" />
              <stop offset="100%" stopColor="#16a34a" />
            </linearGradient>
            <linearGradient id="co2Gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </linearGradient>
          </defs>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BiogasEfficiency;
