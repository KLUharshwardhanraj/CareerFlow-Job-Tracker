import { useState } from 'react';

const initialForm = {
  company: '',
  role: '',
  status: 'Applied',
  workMode: 'On-site',
  location: '',
  jobUrl: '',
  notes: '',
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
      <input
        name="company"
        value={formData.company}
        onChange={handleChange}
        placeholder="Company"
        required
      />
      <input
        name="role"
        value={formData.role}
        onChange={handleChange}
        placeholder="Role"
        required
      />
      <select name="status" value={formData.status} onChange={handleChange}>
        {['Applied', 'OA', 'Interview', 'Offer', 'Rejected'].map((status) => (
          <option key={status} value={status}>{status}</option>
        ))}
      </select>
      <select name="workMode" value={formData.workMode} onChange={handleChange}>
        {['On-site', 'Remote', 'Hybrid'].map((workMode) => (
          <option key={workMode} value={workMode}>{workMode}</option>
        ))}
      </select>
      <input
        name="location"
        value={formData.location}
        onChange={handleChange}
        placeholder="Location"
      />
      <input
        name="jobUrl"
        type="url"
        value={formData.jobUrl}
        onChange={handleChange}
        placeholder="Job URL"
      />
      <textarea
        name="notes"
        value={formData.notes}
        onChange={handleChange}
        maxLength={500}
        placeholder="Notes"
      />
      <button type="submit" disabled={saving}>
        {saving ? 'Saving...' : 'Add Application'}
      </button>
    </form>
  );
}
