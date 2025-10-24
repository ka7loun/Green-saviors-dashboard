import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";

const data = [
  { day: 1, current: 22 },
  { day: 2, current: 19 },
  { day: 3, current: 17 },
  { day: 4, current: 15 },
  { day: 5, current: 13 },
  { day: 6, current: 16 },
  { day: 7, current: 19 },
  { day: 8, current: 21 },
  { day: 9, current: 20 },
  { day: 10, current: 22 },
  { day: 11, current: 21 },
  { day: 12, current: 23 },
  { day: 13, current: 20 },
  { day: 14, current: 19 },
  { day: 15, current: 22 },
  { day: 16, current: 24 },
  { day: 17, current: 26 },
  { day: 18, current: 25 },
  { day: 19, current: 23 },
  { day: 20, current: 24 },
  { day: 21, current: 20 },
  { day: 22, current: 16 },
  { day: 23, current: 13 },
  { day: 24, current: 15 },
  { day: 25, current: 14 },
  { day: 26, current: 17 },
  { day: 27, current: 18 },
  { day: 28, current: 20 },
  { day: 29, current: 21 },
  { day: 30, current: 19 },
];

const gradientOffset = () => {
  const dataMax = Math.max(...data.map((i) => i.current));
  const dataMin = Math.min(...data.map((i) => i.current));

  if (dataMax <= 17) {
    return 0;
  }
  if (dataMin >= 17) {
    return 1;
  }

  return dataMax / (dataMax - dataMin);
};

const off = gradientOffset();

const ProductionToMean = () => {
  return (
    <div className="w-full h-[420px] p-5 pb-24 rounded-lg bg-gradient-to-br from-[#122411] from-[28%] to-[#1c431a] to-[91%]">
      <h1 className="text-xl font-bold mb-2 text-white">Biogas Production</h1>
      <p className="mb-4 text-white opacity-50">Last 2 months comparison</p>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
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
            opacity={0.5}
            label={{
              value: "Day of the month",
              position: "bottom",
              style: { fill: "white", opacity: 0.5 },
            }}
          />
          <YAxis
            stroke="white"
            opacity={0.5}
            domain={[0, 30]}
            ticks={[0, 10, 20, 30]}
            label={{
              value: "Biogas production (per day)",
              angle: -90,
              position: "insideLeft",
              offset: -10,
              style: {
                fill: "white",
                opacity: 0.5,
                textAnchor: "middle",
              },
            }}
          />
          <YAxis
            stroke="white"
            opacity={0.5}
            domain={[0, 30]}
            ticks={[0, 10, 20, 30]}
            label={{
              value: "Biogas production (L per day)",
              angle: -90,
              position: "insideLeft",
              offset: -10,
              style: {
                fill: "white",
                opacity: 0.5,
                textAnchor: "middle",
              },
            }}
          />
          <Tooltip />
          <Legend align="left" wrapperStyle={{ color: "white" }} />
          <defs>
            <linearGradient id="splitColor" x1="0" y1="0" x2="0" y2="1">
              <stop offset={off} stopColor="green" stopOpacity={1} />
              <stop offset={off} stopColor="red" stopOpacity={1} />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey="current"
            stroke="#000"
            fill="url(#splitColor)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ProductionToMean;
