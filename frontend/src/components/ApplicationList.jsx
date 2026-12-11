import { useState } from 'react';

const statuses = ['Applied', 'OA', 'Interview', 'Offer', 'Rejected'];
const workModes = ['On-site', 'Remote', 'Hybrid'];

export default function ApplicationList({
  applications,
  onUpdate,
  onSendEmail,
  onDelete,
}) {
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState(null);
  const [emailPromptId, setEmailPromptId] = useState(null);
  const [emailDraft, setEmailDraft] = useState({
    studentEmail: '',
    subject: '',
    message: '',
  });
  const [sendingId, setSendingId] = useState(null);

  if (!applications.length) {
    return (
      <div className="empty-state">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="3" />
          <path d="M8 9h8M8 13h5" strokeLinecap="round" />
        </svg>
        <h3>No applications found</h3>
        <p>Try another filter or add a new application.</p>
      </div>
    );
  }

  const startEdit = (application) => {
    setEditingId(application._id);
    setEditData({
      company: application.company || '',
      role: application.role || '',
      status: application.status || 'Applied',
      workMode: application.workMode || 'On-site',
      location: application.location || '',
      studentName: application.studentName || '',
      studentEmail: application.studentEmail || '',
      notes: application.notes || '',
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditData(null);
  };

  const saveEdit = async (id) => {
    const updated = await onUpdate(id, editData);
    if (updated) cancelEdit();
  };

  const sendEmail = async (application) => {
    setSendingId(application._id);
    try {
      await onSendEmail(application._id, {
        studentEmail: emailDraft.studentEmail,
        studentName: application.studentName,
        subject: emailDraft.subject,
        message: emailDraft.message,
      });
      setEmailPromptId(null);
      setEmailDraft({ studentEmail: '', subject: '', message: '' });
    } catch {
      return;
    } finally {
      setSendingId(null);
    }
  };

  const openEmailPrompt = (application) => {
    setEmailPromptId(application._id);
    setEmailDraft({
      studentEmail: application.studentEmail || '',
      subject: `Application Status Update: ${application.role} at ${application.company}`,
      message: `Hello ${application.studentName || 'Student'},\n\nYour application status for ${application.role} at ${application.company} is now ${application.status}.\n\nCareerFlow`,
    });
  };

  return (
    <div className="application-list">
      {applications.map((application) => {
        const statusClass = (application.status || 'Applied').toLowerCase().replace(/\s+/g, '-');
        const isEditing = editingId === application._id;

        if (isEditing) {
          return (
            <article className="application-card application-edit-card" key={application._id}>
              <div className="edit-card-heading">
                <h3>Edit application</h3>
                <div className={`locked-status status-badge status-${statusClass}`}>
                  {application.status || 'Applied'}
                </div>
              </div>
              <div className="edit-grid">
                <label>Company<input value={editData.company} onChange={(event) => setEditData({ ...editData, company: event.target.value })} /></label>
                <label>Role<input value={editData.role} onChange={(event) => setEditData({ ...editData, role: event.target.value })} /></label>
                <label>Status<select value={editData.status} onChange={(event) => setEditData({ ...editData, status: event.target.value })}>{statuses.map((status) => <option key={status}>{status}</option>)}</select></label>
                <label>Work Mode<select value={editData.workMode} onChange={(event) => setEditData({ ...editData, workMode: event.target.value })}>{workModes.map((mode) => <option key={mode}>{mode}</option>)}</select></label>
                <label>Location<input value={editData.location} onChange={(event) => setEditData({ ...editData, location: event.target.value })} /></label>
                <label>Student Name<input value={editData.studentName} onChange={(event) => setEditData({ ...editData, studentName: event.target.value })} /></label>
                <label>Student Email<input type="email" value={editData.studentEmail} onChange={(event) => setEditData({ ...editData, studentEmail: event.target.value })} /></label>
                <label className="edit-notes">Notes<textarea maxLength={500} value={editData.notes} onChange={(event) => setEditData({ ...editData, notes: event.target.value })} /></label>
              </div>
              <div className="edit-actions">
                <button type="button" className="save-button" onClick={() => saveEdit(application._id)}>Save</button>
                <button type="button" className="cancel-button" onClick={cancelEdit}>Cancel</button>
              </div>
            </article>
          );
        }

        return (
          <article className="application-card" key={application._id}>
            <div className="application-card-header">
              <div className="application-heading">
                <div className="company-avatar" aria-hidden="true">
                  {(application.company || '?').charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3>{application.company}</h3>
                  <p className="application-role">{application.role}</p>
                </div>
              </div>
              <span className={`locked-status status-badge status-${statusClass}`}>
                {application.status || 'Applied'}
              </span>
            </div>

            {application.emailSent && (
              <div className="email-sent-badge">
                <span>✓ Email sent to student</span>
                <small>
                  {application.studentEmail || 'Recipient unavailable'}
                  {application.lastEmailSentAt && ` · ${new Date(application.lastEmailSentAt).toLocaleDateString()}`}
                </small>
              </div>
            )}

            <div className="application-meta">
              {application.workMode && (
                <span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M4 7h16v12H4zM8 7V4h8v3" strokeLinejoin="round" /></svg>
                  {application.workMode}
                </span>
              )}
              {application.location && (
                <span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1116 0z" /><circle cx="12" cy="10" r="2.5" /></svg>
                  {application.location}
                </span>
              )}
              {application.appliedDate && (
                <span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4M17 3v4M3 10h18" /></svg>
                  {new Date(application.appliedDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
              )}
            </div>

            {application.jobUrl && (
              <a className="job-link" href={application.jobUrl} target="_blank" rel="noreferrer">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M14 5h5v5M19 5l-8 8" /><path d="M10 5H5v14h14v-5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                View job posting
              </a>
            )}
            {application.notes && <p className="application-notes">{application.notes}</p>}

            {emailPromptId === application._id && (
              <div className="email-prompt">
                <label>
                  Applicant Email
                  <input
                    type="email"
                    value={emailDraft.studentEmail}
                    onChange={(event) => setEmailDraft({ ...emailDraft, studentEmail: event.target.value })}
                    placeholder="student@example.com"
                  />
                </label>
                <label>
                  Subject
                  <input
                    value={emailDraft.subject}
                    onChange={(event) => setEmailDraft({ ...emailDraft, subject: event.target.value })}
                  />
                </label>
                <label className="email-message-field">
                  Message
                  <textarea
                    value={emailDraft.message}
                    onChange={(event) => setEmailDraft({ ...emailDraft, message: event.target.value })}
                    rows={4}
                  />
                </label>
                <button type="button" className="send-button" onClick={() => sendEmail(application)} disabled={sendingId === application._id || !emailDraft.studentEmail.trim()}>
                  {sendingId === application._id ? 'Sending...' : 'Send'}
                </button>
                <button type="button" className="cancel-button" onClick={() => {
                  setEmailPromptId(null);
                  setEmailDraft({ studentEmail: '', subject: '', message: '' });
                }}>Cancel</button>
              </div>
            )}

            <div className="application-actions">
              <div className="card-action-buttons">
                <button type="button" className="edit-button" onClick={() => startEdit(application)}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M4 20h4l11-11-4-4L4 16v4zM13 7l4 4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  Edit
                </button>
                <button
                  type="button"
                  className="send-button"
                  disabled={sendingId === application._id}
                  onClick={() => openEmailPrompt(application)}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
                  {sendingId === application._id ? 'Sending...' : application.emailSent ? 'Resend Email' : 'Send Email'}
                </button>
              </div>
              <button type="button" className="delete-button" onClick={() => onDelete(application._id)} aria-label={`Delete ${application.company}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 11v5M14 11v5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}
