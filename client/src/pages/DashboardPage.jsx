import { useCallback, useEffect, useState } from 'react';
import { apiRequest } from '../api';
import JobCard from '../components/JobCard';
import JobForm from '../components/JobForm';
import StatsCards from '../components/StatsCards';

const STATUSES = ['All', 'Wishlist', 'Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'];

function formatDate(value) {
  return new Date(value).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function DashboardPage() {
  const [jobs, setJobs] = useState([]);
  const [stats, setStats] = useState(null);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [sort, setSort] = useState('newest');
  const [editingJob, setEditingJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const query = new URLSearchParams({ search, status, sort });
      const [jobsData, statsData] = await Promise.all([
        apiRequest(`/jobs?${query.toString()}`),
        apiRequest('/jobs/stats'),
      ]);
      setJobs(jobsData.jobs);
      setStats(statsData);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, [search, status, sort]);

  useEffect(() => {
    const timer = setTimeout(loadDashboard, 250);
    return () => clearTimeout(timer);
  }, [loadDashboard]);

  async function handleSubmit(formData) {
    setSaving(true);
    setError('');
    setMessage('');

    try {
      if (editingJob) {
        await apiRequest(`/jobs/${editingJob._id}`, {
          method: 'PUT',
          body: JSON.stringify(formData),
        });
        setMessage('Job application updated successfully.');
        setEditingJob(null);
      } else {
        await apiRequest('/jobs', {
          method: 'POST',
          body: JSON.stringify(formData),
        });
        setMessage('Job application added successfully.');
      }
      await loadDashboard();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(job) {
    const confirmed = window.confirm(`Delete the ${job.title} application at ${job.company}?`);
    if (!confirmed) return;

    setError('');
    setMessage('');

    try {
      await apiRequest(`/jobs/${job._id}`, { method: 'DELETE' });
      if (editingJob?._id === job._id) setEditingJob(null);
      setMessage('Job application deleted successfully.');
      await loadDashboard();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  function handleEdit(job) {
    setEditingJob(job);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <main className="page">
      <section className="hero">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h1>Track every opportunity with confidence.</h1>
          <p>Add applications, update their status, and never miss an important follow-up.</p>
        </div>
      </section>

      {error ? <p className="alert alert-error">{error}</p> : null}
      {message ? <p className="alert alert-success">{message}</p> : null}

      <StatsCards stats={stats} />

      {stats?.upcomingFollowUps?.length ? (
        <section className="panel upcoming-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Coming up</p>
              <h2>Upcoming deadlines & follow-ups</h2>
            </div>
          </div>
          <ul className="upcoming-list">
            {stats.upcomingFollowUps.map((job) => (
              <li key={job._id}>
                <div>
                  <strong>{job.title}</strong>
                  <span>{job.company}</span>
                </div>
                <time>{formatDate(job.followUpDate)}</time>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <JobForm
        editingJob={editingJob}
        onSubmit={handleSubmit}
        onCancel={() => setEditingJob(null)}
        saving={saving}
      />

      <section className="panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Your applications</p>
            <h2>Application list</h2>
          </div>
          <span className="result-count">{jobs.length} shown</span>
        </div>

        <div className="filters">
          <label>
            Search
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Company, role, location, or notes"
            />
          </label>

          <label>
            Status
            <select value={status} onChange={(event) => setStatus(event.target.value)}>
              {STATUSES.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </label>

          <label>
            Sort by
            <select value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="newest">Newest application date</option>
              <option value="oldest">Oldest application date</option>
              <option value="company">Company name</option>
              <option value="followUp">Follow-up date</option>
            </select>
          </label>
        </div>

        {loading ? (
          <p className="empty-state">Loading your applications...</p>
        ) : jobs.length === 0 ? (
          <div className="empty-state">
            <h3>No applications found</h3>
            <p>Add your first application above, or change the search and filters.</p>
          </div>
        ) : (
          <div className="jobs-grid">
            {jobs.map((job) => (
              <JobCard key={job._id} job={job} onEdit={handleEdit} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
