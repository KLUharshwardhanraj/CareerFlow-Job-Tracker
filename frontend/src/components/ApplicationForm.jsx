import { useState } from 'react';

const initialForm = {
  company: '',
  role: '',
  status: 'Applied',
  workMode: 'On-site',
  location: '',
  jobUrl: '',
  notes: '',
  studentName: '',
  studentEmail: '',
};

export default function ApplicationForm({ onAdd, saving = false }) {
  const [formData, setFormData] = useState(initialForm);

  const handleChange = ({ target: { name, value } }) => {
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await onAdd(formData);
    setFormData(initialForm);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" value={formData.company} onChange={handleChange} placeholder="e.g. Acme Inc." required />
      </div>
      <div className="form-field">
        <label htmlFor="role">Role</label>
        <input id="role" name="role" value={formData.role} onChange={handleChange} placeholder="e.g. Product Designer" required />
      </div>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="status">Status</label>
          <select id="status" name="status" value={formData.status} onChange={handleChange}>
            {['Applied', 'OA', 'Interview', 'Offer', 'Rejected'].map((status) => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="workMode">Work Mode</label>
          <select id="workMode" name="workMode" value={formData.workMode} onChange={handleChange}>
            {['On-site', 'Remote', 'Hybrid'].map((workMode) => (
              <option key={workMode} value={workMode}>{workMode}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="location">Location</label>
          <input id="location" name="location" value={formData.location} onChange={handleChange} placeholder="City or region" />
        </div>
        <div className="form-field">
          <label htmlFor="jobUrl">Job URL</label>
          <input id="jobUrl" name="jobUrl" type="url" value={formData.jobUrl} onChange={handleChange} placeholder="https://" />
        </div>
      </div>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="studentName">Student Name</label>
          <input id="studentName" name="studentName" value={formData.studentName} onChange={handleChange} placeholder="Student name" />
        </div>
        <div className="form-field">
          <label htmlFor="studentEmail">Student Email</label>
          <input id="studentEmail" name="studentEmail" type="email" value={formData.studentEmail} onChange={handleChange} placeholder="student@example.com" />
        </div>
      </div>
      <div className="form-field">
        <label htmlFor="notes">Notes</label>
        <textarea id="notes" name="notes" value={formData.notes} onChange={handleChange} maxLength={500} placeholder="Add context, contacts, or next steps" />
      </div>
      <button type="submit" disabled={saving}>
        {saving ? 'Saving...' : 'Add Application'}
      </button>
    </form>
  );
}
