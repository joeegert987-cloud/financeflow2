"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import SearchBar from "@/components/SearchBar";
import SearchResults from "@/components/SearchResults";

export default function AppShell({ children }) {
  const [results, setResults] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [goals, setGoals] = useState([]);

  useEffect(() => {
    fetch("https://financeflow-backend2.onrender.com/transactions")
      .then((res) => res.json())
      .then(setTransactions);

    fetch("https://financeflow-backend2.onrender.com/categories")
      .then((res) => res.json())
      .then(setCategories);

    fetch("https://financeflow-backend2.onrender.com/budgets")
      .then((res) => res.json())
      .then(setBudgets);

    fetch("https://financeflow-backend2.onrender.com/goals")
      .then((res) => res.json())
      .then(setGoals);
  }, []);

  const handleSearch = (query) => {
    const q = query.toLowerCase().trim();
    if (!q) return setResults([]);

    const matches = [];

    transactions.forEach((t) => {
      if (t.name?.toLowerCase().includes(q)) {
        matches.push({ type: "Transaction", name: t.name });
      }
    });

    categories.forEach((c) => {
      if (c.name?.toLowerCase().includes(q)) {
        matches.push({ type: "Category", name: c.name });
      }
    });

    budgets.forEach((b) => {
      if (b.category?.toLowerCase().includes(q)) {
        matches.push({ type: "Budget", name: b.category });
      }
    });

    goals.forEach((g) => {
      if (g.name?.toLowerCase().includes(q)) {
        matches.push({ type: "Goal", name: g.name });
      }
    });

    setResults(matches);
  };

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-content">
        <SearchBar onSearch={handleSearch} />
        <SearchResults results={results} />
        {children}
      </main>
    </div>
  );
}
