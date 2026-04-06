import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import { useFinance } from "../context/FinanceContext";

export default function Charts() {
  const { transactions } = useFinance();

  const data = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => {
      const found = acc.find((i) => i.name === t.category);
      if (found) found.value += t.amount;
      else acc.push({ name: t.category, value: t.amount });
      return acc;
    }, []);

  const COLORS = ["#f87171", "#60a5fa", "#34d399", "#fbbf24"];

  const highest = data.reduce(
    (max, item) => (item.value > (max?.value || 0) ? item : max),
    null
  );

  const totalExpense = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="mt-6 bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
      <h3 className="text-xl font-semibold mb-6">Spending Overview</h3>

      <div className="grid md:grid-cols-2 gap-6 items-center">

        <div className="flex justify-center">
          <PieChart width={300} height={300}>
            <Pie data={data} dataKey="value" outerRadius={100} label>
              {data.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </div>

        <div className="space-y-4">
          <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded">
            <p>Total Expense</p>
            <p className="text-xl font-bold text-red-500">₹{totalExpense}</p>
          </div>

          {highest && (
            <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded">
              <p>Highest Spending</p>
              <p className="font-bold">{highest.name} (₹{highest.value})</p>
            </div>
          )}

          <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded">
            <p>Insight</p>
            <p className="text-sm">
              You spend most on <b>{highest?.name}</b>. Consider reducing it.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}