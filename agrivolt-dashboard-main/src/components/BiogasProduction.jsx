import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  { day: 1, current: 3, previous: 12 },
  { day: 2, current: 2, previous: 11 },
  { day: 3, current: 2, previous: 9 },
  { day: 4, current: 3, previous: 7 },
  { day: 5, current: 5, previous: 6 },
  { day: 6, current: 7, previous: 7 },
  { day: 7, current: 8, previous: 8 },
  { day: 8, current: 10, previous: 10 },
  { day: 9, current: 12, previous: 13 },
  { day: 10, current: 13, previous: 16 },
  { day: 11, current: 14, previous: 19 },
  { day: 12, current: 15, previous: 20 },
  { day: 13, current: 16, previous: 19 },
  { day: 14, current: 17, previous: 17 },
  { day: 15, current: 16, previous: 15 },
  { day: 16, current: 18, previous: 12 },
  { day: 17, current: 19, previous: 9 },
  { day: 18, current: 21, previous: 7 },
  { day: 19, current: 22, previous: 6 },
  { day: 20, current: 20, previous: 5 },
  { day: 21, current: 19, previous: 4 },
  { day: 22, current: 25, previous: 6 },
  { day: 23, current: 26, previous: 8 },
  { day: 24, current: 24, previous: 9 },
  { day: 25, current: 22, previous: 10 },
  { day: 26, current: 19, previous: 11 },
  { day: 27, current: 17, previous: 10 },
  { day: 28, current: 14, previous: 8 },
  { day: 29, current: 12, previous: 6 },
  { day: 30, current: 11, previous: 4 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 rounded-lg shadow-lg">
        <p className="text-lg font-bold">
          {payload[1].value.toFixed(0)} to {payload[0].value.toFixed(0)}
        </p>
        <p
          className={
            payload[0].value - payload[1].value > 0
              ? "text-sm text-green-400"
              : "text-sm text-red-400"
          }
        >
          Production{" "}
          {payload[0].value - payload[1].value >= 0 ? "increased" : "decreased"}{" "}
          by{" "}
          {payload[0].value - payload[1].value >= 0
            ? (
                ((payload[0].value - payload[1].value) / payload[0].value) *
                100
              ).toFixed(0)
            : (
                (((payload[0].value - payload[1].value) * -1) /
                  payload[1].value) *
                100
              ).toFixed(0)}
          %
        </p>
      </div>
    );
  }
  return null;
};

const BiogasProduction = () => {
  return (
    <div className="w-full h-[420px] p-6 pb-24 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 hover:border-white/30 transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-xl font-bold text-white mb-1">Biogas Production</h1>
          <p className="text-green-200 text-sm">Last 2 months comparison</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-green-400 to-emerald-400"></div>
            <span className="text-white text-sm">Current Month</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400"></div>
            <span className="text-white text-sm">Previous Month</span>
          </div>
        </div>
      </div>
      
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{
            top: 10,
            right: 30,
            left: 20,
            bottom: 20,
          }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="rgba(255,255,255,0.1)"
          />
          <XAxis
            dataKey="day"
            stroke="white"
            opacity={0.7}
            fontSize={12}
            tickLine={false}
            axisLine={false}
            label={{
              value: "Day of the month",
              position: "bottom",
              style: { fill: "white", opacity: 0.7, fontSize: "12px" },
            }}
          />
          <YAxis
            stroke="white"
            opacity={0.7}
            domain={[0, 30]}
            ticks={[0, 10, 20, 30]}
            fontSize={12}
            tickLine={false}
            axisLine={false}
            label={{
              value: "Production (L/day)",
              angle: -90,
              position: "insideLeft",
              offset: -10,
              style: {
                fill: "white",
                opacity: 0.7,
                fontSize: "12px",
                textAnchor: "middle",
              },
            }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            align="right"
            wrapperStyle={{
              color: "white",
              paddingTop: "10px",
              fontSize: "12px",
            }}
          />
          <Line
            type="monotone"
            dataKey="current"
            stroke="url(#currentGradient)"
            strokeWidth={3}
            dot={false}
            name="Current Month"
            activeDot={{ 
              r: 6, 
              fill: "#22c55e",
              stroke: "#ffffff",
              strokeWidth: 2
            }}
          />
          <Line
            type="monotone"
            dataKey="previous"
            stroke="url(#previousGradient)"
            strokeWidth={2}
            dot={false}
            name="Previous Month"
            strokeDasharray="5 5"
            activeDot={{ 
              r: 4, 
              fill: "#3b82f6",
              stroke: "#ffffff",
              strokeWidth: 2
            }}
          />
          
          {/* Gradient definitions */}
          <defs>
            <linearGradient id="currentGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#22c55e" />
              <stop offset="100%" stopColor="#16a34a" />
            </linearGradient>
            <linearGradient id="previousGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </linearGradient>
          </defs>
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BiogasProduction;
