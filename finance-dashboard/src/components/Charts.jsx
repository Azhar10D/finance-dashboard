import { LineChart, Line, XAxis, YAxis, Tooltip, PieChart, Pie } from "recharts";

export const LineChartComp = ({ data }) => (
  <LineChart width={400} height={200} data={data}>
    <XAxis dataKey="date" />
    <YAxis />
    <Tooltip />
    <Line type="monotone" dataKey="amount" />
  </LineChart>
);

export const PieChartComp = ({ data }) => (
  <PieChart width={300} height={200}>
    <Pie data={data} dataKey="amount" nameKey="category" />
  </PieChart>
);
