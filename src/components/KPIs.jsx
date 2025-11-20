function Card({ label, value }) {
    return (
      <div
        style={{
          background: "#f5f5f5",
          padding: "20px",
          borderRadius: "12px",
          textAlign: "center",
          flex: 1,
          minWidth: "150px"
        }}
      >
        <h4>{label}</h4>
        <h2 style={{ marginTop: "10px" }}>{value}</h2>
      </div>
    );
  }
  
  export default function KPIs({ data }) {
    const total = data.length;
    const avgSalary = Math.round(
      data.reduce((a, b) => a + (b.medianBaseSalary || 0), 0) / total
    );
    const avgRank = Math.round(data.reduce((a, b) => a + (b.rank || 0), 0) / total);
  
    return (
      <div style={{ display: "flex", gap: "1rem", marginBottom: "20px" }}>
        <Card label="Total Colleges" value={total} />
        <Card label="Avg Salary" value={avgSalary} />
        <Card label="Avg Population" value={avgRank} />
      </div>
    );
  }
  