const statuses = ['All', 'Applied', 'OA', 'Interview', 'Offer', 'Rejected'];

export default function FilterBar({ search, onSearchChange, status, onStatusChange }) {
  return (
    <div className="filter-bar">
      <div className="filter-search">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="11" cy="11" r="6" />
          <path d="M16 16l4 4" strokeLinecap="round" />
        </svg>
        <input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search company or role"
        />
      </div>
      <div className="status-pills" aria-label="Filter by status">
        {statuses.map((option) => (
          <button
            type="button"
            key={option}
            className={status === option ? 'active' : ''}
            onClick={() => onStatusChange(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
