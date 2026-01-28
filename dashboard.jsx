"use client";

import { useEffect, useState } from "react";

export default function DashboardPage() {
  const [transactions, setTransactions] = useState([]);
  const [income, setIncome] = useState(0);
  const [expenses, setExpenses] = useState(0);
  const [balance, setBalance] = useState(0);
  const [net, setNet] = useState(0);

  // Fetch real data from your backend
  useEffect(() => {
    fetch("https://financeflow-backend2.onrender.com/transactions")
      .then((res) => res.json())
      .then((data) => {
        setTransactions(data);

        // Calculate totals
        let totalIncome = 0;
        let totalExpenses = 0;

        data.forEach((t) => {
          if (t.type === "income") totalIncome += t.amount;
          if (t.type === "expense") totalExpenses += t.amount;
        });

        setIncome(totalIncome);
        setExpenses(totalExpenses);
        setNet(totalIncome - totalExpenses);
        setBalance(totalIncome - totalExpenses); // or your own balance logic
      });
  }, []);

  return (
    <div className="dashboard-container">

      {/* Metrics */}
      <div className="dashboard-grid">
        <div className="metric-card">
          <h3>Income (Month)</h3>
          <p className="metric-value">${income}</p>
        </div>

        <div className="metric-card">
          <h3>Expenses (Month)</h3>
          <p className="metric-value">${expenses}</p>
        </div>

        <div className="metric-card">
          <h3>Net</h3>
          <p className="metric-value">${net}</p>
        </div>

        <div className="metric-card">
          <h3>Balance</h3>
          <p className="metric-value">${balance}</p>
        </div>
      </div>

      {/* History */}
      <div className="history-card">
        <h3>History</h3>

        <div className="history-list">
          {transactions.map((t, i) => (
            <div
              key={i}
              className={`history-item ${
                t.type === "income" ? "income" : "expense"
              }`}
            >
              <span className="history-label">
                {t.type.toUpperCase()}: ${t.amount}
              </span>
              <span className="history-category">— {t.category}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
