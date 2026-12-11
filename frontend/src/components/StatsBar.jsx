export default function StatsBar({ applications }) {
  const counts = {
    Total: applications.length,
    Applied: applications.filter(({ status }) => status === 'Applied').length,
    OA: applications.filter(({ status }) => status === 'OA').length,
    Interview: applications.filter(({ status }) => status === 'Interview').length,
    Offer: applications.filter(({ status }) => status === 'Offer').length,
    Rejected: applications.filter(({ status }) => status === 'Rejected').length,
  };

  return (
    <div className="stats-bar">
      {Object.entries(counts).map(([label, count]) => (
        <div className="stats-card" key={label}>
          <strong>{count}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
