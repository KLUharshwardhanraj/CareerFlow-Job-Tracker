export default function StatsBar({ applications }) {
  const cards = [
    { label: 'Total', count: applications.length, color: 'indigo', icon: 'M4 7h16M4 12h16M4 17h10' },
    { label: 'Applied', count: applications.filter(({ status }) => status === 'Applied').length, color: 'blue', icon: 'M12 5v14m-7-7h14' },
    { label: 'OA', count: applications.filter(({ status }) => status === 'OA').length, color: 'purple', icon: 'M4 5h16v14H4zM8 9h8M8 13h5' },
    { label: 'Interview', count: applications.filter(({ status }) => status === 'Interview').length, color: 'amber', icon: 'M7 12h10M12 7v10M5 5l14 14' },
    { label: 'Offer', count: applications.filter(({ status }) => status === 'Offer').length, color: 'emerald', icon: 'M5 12l4 4L19 6' },
    { label: 'Rejected', count: applications.filter(({ status }) => status === 'Rejected').length, color: 'rose', icon: 'M6 6l12 12M18 6L6 18' },
  ];

  return (
    <div className="stats-bar">
      {cards.map(({ label, count, color, icon }) => (
        <div className={`stats-card stats-${color}`} key={label}>
          <span className="stats-accent" />
          <div className="stats-card-top">
            <div>
              <strong>{count}</strong>
              <span>{label}</span>
            </div>
            <span className="stats-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d={icon} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
