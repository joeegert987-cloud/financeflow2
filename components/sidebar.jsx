"use client";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">FinanceFlow</h2>
      <nav className="nav-links">
        <a href="/dashboard">Dashboard</a>
        <a href="/budgets">Budgets</a>
        <a href="/goals">Goals</a>
        <a href="/analytics">Analytics</a>
        <a href="/settings">Settings</a>
      </nav>
    </aside>
  );
}
