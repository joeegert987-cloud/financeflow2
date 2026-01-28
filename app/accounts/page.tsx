export default function AccountsPage() {
  return (
    <div style={{
      padding: "24px",
      display: "flex",
      flexDirection: "column",
      gap: "16px",
      maxWidth: "600px",
      margin: "0 auto"
    }}>
      
      <h1 style={{ fontSize: "28px", fontWeight: "600" }}>
        Accounts
      </h1>

      <div style={{
        background: "#ffffff",
        padding: "20px",
        borderRadius: "16px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        display: "flex",
        flexDirection: "column",
        gap: "6px"
      }}>
        <div style={{ fontSize: "18px", fontWeight: "600" }}>
          Bank Name
        </div>
        <div style={{ fontSize: "14px", color: "#666" }}>
          Checking Account
        </div>
        <div style={{ fontSize: "24px", fontWeight: "700", marginTop: "8px" }}>
          $0.00
        </div>
        <div style={{ fontSize: "12px", color: "#999" }}>
          Updated just now
        </div>
      </div>

    </div>
  );
}
