import { useState, useEffect } from "react";
import SummaryCard from "../components/SummaryCard";
import TransactionTable from "../components/TransactionTable";
import RoleSwitcher from "../components/RoleSwitcher";
import Charts from "../components/Charts";
import LineChartComponent from "../components/LineChart";

export default function Dashboard() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 dark:text-white p-6 transition-all duration-300">
      
      {/* 🔝 HEADER */}
      <div className="flex justify-between items-center mb-6">

        {/* LEFT: Logo + Title */}
        <div className="flex items-center gap-3">
          <img src="/finlogo.png" alt="logo" className="w-10 h-10 object-contain" />
          <h1 className="text-2xl md:text-3xl font-bold tracking-wide">
            FinTrack Dashboard
          </h1>
        </div>

        {/* RIGHT: Dark Mode */}
        <button
          onClick={() => setDark(!dark)}
          className="px-4 py-2 bg-black text-white rounded dark:bg-white dark:text-black"
        >
          {dark ? "Light Mode" : "Dark Mode"}
        </button>

      </div>

      {/* 🔐 ROLE */}
      <div className="mb-6">
        <RoleSwitcher />
      </div>

      {/* 💰 CARDS */}
      <div className="mb-6">
        <SummaryCard />
      </div>

      {/* 📊 CHARTS */}
      <div className="mb-6">
        <Charts />
      </div>

      {/* 📋 TABLE */}
      <div className="mb-6">
        <TransactionTable />
      </div>

      {/* 📈 LINE CHART */}
      <LineChartComponent />

    </div>
  );
}