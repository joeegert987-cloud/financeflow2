<div className="history-card">
  <h3>History</h3>
  <div className="history-list">
    {transactions.map((t, i) => (
      <div key={i} className={`history-item ${t.type.toLowerCase()}`}>
        <span>
          {t.type.toUpperCase()}: ${t.amount}
          <span className="history-category"> — {t.category}</span>
        </span>
      </div>
    ))}
  </div>
</div>
