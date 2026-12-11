const statuses = ['All', 'Applied', 'OA', 'Interview', 'Offer', 'Rejected'];

export default function FilterBar({ search, onSearchChange, status, onStatusChange }) {
  return (
    <div className="filter-bar">
      <input
        type="search"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search company or role"
      />
      <select value={status} onChange={(event) => onStatusChange(event.target.value)}>
        {statuses.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
    </div>
  );
}
