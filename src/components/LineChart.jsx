import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";
import { useFinance } from "../context/FinanceContext";

export default function LineChartComponent() {
  const { transactions } = useFinance();

  return (
    <div className="mt-6 bg-white dark:bg-gray-800 p-5 rounded-xl shadow">
      <h3 className="text-xl font-semibold mb-4">Balance Trend</h3>

      <LineChart width={500} height={300} data={transactions}>
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="amount" stroke="#3b82f6" />
      </LineChart>
    </div>
  );
}