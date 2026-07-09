export default function StatGrid({ stats }) {
  return (
    <div className="stat-grid">
      {stats.map((item) => (
        <div className="stat-card" key={item.label}>
          <span>{item.label}</span>
          <strong>{item.value}</strong>
        </div>
      ))}
    </div>
  );
}
