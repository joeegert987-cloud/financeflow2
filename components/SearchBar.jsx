"use client";

export default function SearchBar({ onSearch }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search transactions, budgets, goals..."
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  );
}
