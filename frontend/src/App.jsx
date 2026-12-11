import { useEffect, useState } from 'react';
import StatsBar from './components/StatsBar';
import ApplicationForm from './components/ApplicationForm';
import FilterBar from './components/FilterBar';
import ApplicationList from './components/ApplicationList';
import {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication,
} from './services/applicationService';
import './App.css';

function App() {
  const [applications, setApplications] = useState([]);
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    const fetchApplications = async () => {
      setLoading(true);
      setError('');

      try {
        const data = await getApplications({
          status: statusFilter === 'All' ? undefined : statusFilter,
          search: searchQuery.trim() || undefined,
        });
        if (active) setApplications(data);
      } catch (requestError) {
        if (active) setError(requestError.message);
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchApplications();
    return () => {
      active = false;
    };
  }, [statusFilter, searchQuery]);

  const handleAdd = async (formData) => {
    setSaving(true);
    setError('');

    try {
      const created = await createApplication(formData);
      setApplications((current) => [created, ...current]);
    } catch (requestError) {
      setError(requestError.message);
      throw requestError;
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    setError('');

    try {
      const updated = await updateApplication(id, { status: newStatus });
      setApplications((current) =>
        current.map((application) =>
          application._id === id ? updated : application
        )
      );
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  const handleDelete = async (id) => {
    setError('');

    try {
      await deleteApplication(id);
      setApplications((current) =>
        current.filter((application) => application._id !== id)
      );
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <div>
          <p className="eyebrow">Career dashboard</p>
          <h1>Job Applications</h1>
        </div>
      </header>

      {error && (
        <div className="error-banner" role="alert">
          <span>{error}</span>
          <button type="button" onClick={() => setError('')} aria-label="Dismiss error">
            &times;
          </button>
        </div>
      )}

      <StatsBar applications={applications} />

      <section className="dashboard-grid">
        <aside className="form-card">
          <h2>Add application</h2>
          <ApplicationForm onAdd={handleAdd} saving={saving} />
        </aside>

        <section className="applications-panel">
          <FilterBar
            search={searchQuery}
            onSearchChange={setSearchQuery}
            status={statusFilter}
            onStatusChange={setStatusFilter}
          />
          {loading ? (
            <p className="loading-message">Loading applications...</p>
          ) : (
            <ApplicationList
              applications={applications}
              onStatusChange={handleStatusChange}
              onDelete={handleDelete}
            />
          )}
        </section>
      </section>
    </main>
  );
}

export default App;
