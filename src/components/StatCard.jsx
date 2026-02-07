export default function StatCard({ label, value, sublabel }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: 12,
        padding: 14,
        background: "#fff",
      }}
    >
      <div style={{ fontSize: 12, color: "#666" }}>{label}</div>
      <div style={{ fontSize: 22, fontWeight: 800, marginTop: 6 }}>{value}</div>
      {sublabel ? <div style={{ fontSize: 12, color: "#888", marginTop: 6 }}>{sublabel}</div> : null}
    </div>
  );
}
