type AccountCardProps = {
  bank: string;
  type: string;
  balance: number;
  change: number;
  institution: string;
};

export default function AccountCard({
  bank,
  type,
  balance,
  change,
  institution,
}: AccountCardProps) {
  return (
    <div className="account-card">
      <div className="account-card-header">
        <h3>{bank}</h3>
        <span className="account-type">{type}</span>
      </div>

      <div className="account-balance">
        <span className="balance-amount">${balance.toFixed(2)}</span>
        <span className="balance-change">
          {change > 0 ? "+" : ""}
          {change}%
        </span>
      </div>

      <div className="account-footer">
        <span className="institution">{institution}</span>
      </div>
    </div>
  );
}
