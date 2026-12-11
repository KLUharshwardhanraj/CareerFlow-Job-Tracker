const API_URL = import.meta.env.VITE_API_URL;

const request = async (path, options) => {
  const response = await fetch(`${API_URL}${path}`, options);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Request failed');
  }

  return data;
};

export const getApplications = ({ status, search } = {}) => {
  const params = new URLSearchParams();

  if (status) params.set('status', status);
  if (search) params.set('search', search);

  const query = params.toString();
  return request(`/applications${query ? `?${query}` : ''}`);
};

export const createApplication = (data) =>
  request('/applications', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

export const updateApplication = (id, data) =>
  request(`/applications/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

export const deleteApplication = (id) =>
  request(`/applications/${id}`, { method: 'DELETE' });

export const sendStatusEmail = (id, payload) =>
  request(`/applications/${id}/send-email`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
