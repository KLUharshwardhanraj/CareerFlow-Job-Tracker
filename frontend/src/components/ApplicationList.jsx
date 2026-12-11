const statuses = ['Applied', 'OA', 'Interview', 'Offer', 'Rejected'];

export default function ApplicationList({
  applications,
  onStatusChange,
  onDelete,
}) {
  if (!applications.length) {
    return <p>No applications found.</p>;
  }

  return (
    <div className="application-list">
      {applications.map((application) => (
        <article className="application-card" key={application._id}>
          <div className="application-card-header">
            <div>
              <h3>{application.company}</h3>
              <p className="application-role">{application.role}</p>
            </div>
            <span className={`status-badge status-${(application.status || 'Applied').toLowerCase().replace(/\s+/g, '-')}`}>
              {application.status || 'Applied'}
            </span>
          </div>
          <div className="application-meta">
            {application.workMode && <span>{application.workMode}</span>}
            {application.location && <span>{application.location}</span>}
            {application.appliedDate && (
              <span>{new Date(application.appliedDate).toLocaleDateString()}</span>
            )}
          </div>
          {application.jobUrl && (
            <a className="job-link" href={application.jobUrl} target="_blank" rel="noreferrer">
              View job
            </a>
          )}
          {application.notes && <p className="application-notes">{application.notes}</p>}
          <div className="application-actions">
            <select
              value={application.status || 'Applied'}
              onChange={(event) =>
                onStatusChange(application._id, event.target.value)
              }
              aria-label={`Status for ${application.company}`}
            >
              {statuses.map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
            <button type="button" className="delete-button" onClick={() => onDelete(application._id)}>
              Delete
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
