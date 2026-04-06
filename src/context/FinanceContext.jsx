import { createContext, useContext, useState, useEffect } from "react";
import { transactionsData } from "../data/mockData";

const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  // 💾 Load from localStorage
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : transactionsData;
  });

  const [role, setRole] = useState("viewer");

  // 💾 Save to localStorage
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (tx) => {
    setTransactions([...transactions, { ...tx, id: Date.now() }]);
  };

  return (
    <FinanceContext.Provider
      value={{ transactions, role, setRole, addTransaction }}
    >
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => useContext(FinanceContext);