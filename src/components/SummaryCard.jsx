import { useFinance } from "../context/FinanceContext";

export default function SummaryCard() {
  const { transactions } = useFinance();

  const income = transactions
    .filter(t => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income - expense;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

      <div className="bg-green-100 dark:bg-gray-800 p-5 rounded-xl shadow">
        <h3 className="text-gray-600 dark:text-gray-300">Income</h3>
        <p className="text-2xl font-bold text-green-600">₹{income}</p>
      </div>

      <div className="bg-red-100 dark:bg-gray-800 p-5 rounded-xl shadow">
        <h3 className="text-gray-600 dark:text-gray-300">Expense</h3>
        <p className="text-2xl font-bold text-red-500">₹{expense}</p>
      </div>

      <div className="bg-blue-100 dark:bg-gray-800 p-5 rounded-xl shadow">
        <h3 className="text-gray-600 dark:text-gray-300">Balance</h3>
        <p className="text-2xl font-bold text-blue-500">₹{balance}</p>
      </div>

    </div>
  );
}