import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getDashboardStats } from '../services/dashboard.service';
import { getComplaints } from '../services/complaint.service';
import ComplaintList from '../components/ComplaintList';

function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0,
  });
  const [recentComplaints, setRecentComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboard = async () => {
    setLoading(true);
    setError('');
    try {
      const [dashboardData, complaintsData] = await Promise.all([
        getDashboardStats(),
        getComplaints(),
      ]);
      setStats(dashboardData);
      setRecentComplaints(complaintsData.slice(0, 5));
    } catch (err) {
      setError(err.message || 'Unable to load dashboard data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const getPercentage = (value) => {
    if (!stats.total) return 0;
    return Math.round((value / stats.total) * 100);
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p className="page-subtitle">
            Overview of campus facility complaints and resolution status.
          </p>
        </div>
        <div className="header-actions">
          <Link to="/complaints" className="btn btn-secondary">
            Manage Complaints
          </Link>
          <Link to="/submit" className="btn btn-primary">
            + Submit Complaint
          </Link>
        </div>
      </div>

      {error && (
        <div className="alert alert-error" role="alert">
          <span>{error}</span>
          <button type="button" className="btn btn-sm btn-secondary" onClick={loadDashboard}>
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <div className="loading-card">Loading dashboard statistics...</div>
      ) : (
        <>
          <section className="stats-grid" aria-label="Complaint statistics">
            <div className="stat-card stat-total">
              <div className="stat-label">Total Complaints</div>
              <div className="stat-value">{stats.total}</div>
              <div className="stat-meta">All submitted records</div>
            </div>

            <div className="stat-card stat-pending">
              <div className="stat-label">Pending</div>
              <div className="stat-value">{stats.pending}</div>
              <div className="stat-meta">
                {getPercentage(stats.pending)}% of total
              </div>
            </div>

            <div className="stat-card stat-progress">
              <div className="stat-label">In Progress</div>
              <div className="stat-value">{stats.inProgress}</div>
              <div className="stat-meta">
                {getPercentage(stats.inProgress)}% of total
              </div>
            </div>

            <div className="stat-card stat-resolved">
              <div className="stat-label">Resolved</div>
              <div className="stat-value">{stats.resolved}</div>
              <div className="stat-meta">
                {getPercentage(stats.resolved)}% of total
              </div>
            </div>
          </section>

          {stats.total > 0 && (
            <section className="card progress-card">
              <div className="card-header">
                <h2>Status Breakdown</h2>
                <span className="muted-text">
                  {getPercentage(stats.resolved)}% resolved
                </span>
              </div>
              <div
                className="progress-bar"
                role="img"
                aria-label={`${stats.pending} pending, ${stats.inProgress} in progress, ${stats.resolved} resolved`}
              >
                <div
                  className="progress-segment progress-pending"
                  style={{ width: `${(stats.pending / stats.total) * 100}%` }}
                />
                <div
                  className="progress-segment progress-in-progress"
                  style={{ width: `${(stats.inProgress / stats.total) * 100}%` }}
                />
                <div
                  className="progress-segment progress-resolved"
                  style={{ width: `${(stats.resolved / stats.total) * 100}%` }}
                />
              </div>
              <div className="progress-legend">
                <span>
                  <i className="legend-dot dot-pending" /> Pending ({stats.pending})
                </span>
                <span>
                  <i className="legend-dot dot-progress" /> In Progress ({stats.inProgress})
                </span>
                <span>
                  <i className="legend-dot dot-resolved" /> Resolved ({stats.resolved})
                </span>
              </div>
            </section>
          )}

          <section className="card">
            <div className="card-header">
              <div>
                <h2>Recent Complaints</h2>
                <p className="muted-text">Latest 5 submissions across campus</p>
              </div>
              <Link to="/complaints" className="text-link">
                View all complaints &rarr;
              </Link>
            </div>
            <ComplaintList complaints={recentComplaints} compact />
          </section>
        </>
      )}
    </div>
  );
}

export default Dashboard;
