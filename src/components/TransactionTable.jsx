import { useFinance } from "../context/FinanceContext";
import { useState } from "react";

export default function TransactionTable() {
  const { transactions, role } = useFinance();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all"); // ✅ FILTER STATE

  // ✅ FILTER + SEARCH LOGIC
  const filteredTransactions = transactions
    .filter((t) =>
      t.category.toLowerCase().includes(search.toLowerCase())
    )
    .filter((t) =>
      filter === "all" ? true : t.type === filter
    );

  return (
    <div className="mt-6 bg-white dark:bg-gray-800 p-5 rounded-xl shadow">
      <h3 className="text-xl font-semibold mb-4">Transactions</h3>

      {/* 🔐 Admin Button */}
      {role === "admin" && (
        <button className="mb-4 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600">
          ➕ Add Transaction
        </button>
      )}

      {/* 🔍 Search + Filter */}
      <div className="flex gap-3 mb-4 flex-wrap">

        {/* Search */}
        <input
          type="text"
          placeholder="Search category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded w-full md:w-1/3"
        />

        {/* Filter */}
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

      </div>

      {/* 📋 Table */}
      <table className="w-full text-left">
        <thead>
          <tr className="border-b bg-gray-100 dark:bg-gray-700">
            <th className="p-2">Date</th>
            <th className="p-2">Amount</th>
            <th className="p-2">Category</th>
            <th className="p-2">Type</th>
          </tr>
        </thead>

        <tbody>
          {filteredTransactions.length > 0 ? (
            filteredTransactions.map((t) => (
              <tr
                key={t.id}
                className="border-b hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                <td className="p-2">{t.date}</td>
                <td className="p-2 font-medium">₹{t.amount}</td>
                <td className="p-2">{t.category}</td>
                <td
                  className={`p-2 font-semibold ${
                    t.type === "income"
                      ? "text-green-600"
                      : "text-red-500"
                  }`}
                >
                  {t.type}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="text-center p-4 text-gray-500">
                No transactions found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}