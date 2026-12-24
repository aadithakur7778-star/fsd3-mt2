import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import ComplaintList from '../components/ComplaintList';
import {
  getComplaints,
  updateComplaint,
  deleteComplaint,
  COMPLAINT_CATEGORIES,
  COMPLAINT_STATUSES,
} from '../services/complaint.service';

function Complaints() {
  const [complaints, setComplaints] = useState([]);
  const [rollNumberQuery, setRollNumberQuery] = useState('');
  const [debouncedRollNumber, setDebouncedRollNumber] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');
  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedRollNumber(rollNumberQuery);
    }, 250);
    return () => clearTimeout(timer);
  }, [rollNumberQuery]);

  const fetchComplaints = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getComplaints({
        rollNumber: debouncedRollNumber,
        category: categoryFilter,
        status: statusFilter,
      });
      setComplaints(data);
    } catch (err) {
      setError(err.message || 'Failed to load complaints.');
    } finally {
      setLoading(false);
    }
  }, [debouncedRollNumber, categoryFilter, statusFilter]);

  useEffect(() => {
    fetchComplaints();
  }, [fetchComplaints]);

  const handleStatusChange = async (id, newStatus) => {
    setUpdatingId(id);
    setError('');
    setFeedback('');
    try {
      const updated = await updateComplaint(id, { status: newStatus });
      setComplaints((prev) =>
        prev.map((item) => (item._id === id ? updated : item))
      );
      if (statusFilter !== 'All' && statusFilter !== newStatus) {
        setComplaints((prev) => prev.filter((item) => item._id !== id));
      }
      setFeedback(`Status updated to "${newStatus}".`);
    } catch (err) {
      setError(err.message || 'Failed to update complaint status.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (complaint) => {
    const confirmed = window.confirm(
      `Delete complaint submitted by ${complaint.studentName} (${complaint.rollNumber})?`
    );
    if (!confirmed) return;

    setDeletingId(complaint._id);
    setError('');
    setFeedback('');
    try {
      await deleteComplaint(complaint._id);
      setComplaints((prev) =>
        prev.filter((item) => item._id !== complaint._id)
      );
      setFeedback('Complaint deleted successfully.');
    } catch (err) {
      setError(err.message || 'Failed to delete complaint.');
    } finally {
      setDeletingId(null);
    }
  };

  const clearFilters = () => {
    setRollNumberQuery('');
    setDebouncedRollNumber('');
    setCategoryFilter('All');
    setStatusFilter('All');
  };

  const hasActiveFilters =
    rollNumberQuery.trim() !== '' ||
    categoryFilter !== 'All' ||
    statusFilter !== 'All';

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>All Complaints</h1>
          <p className="page-subtitle">
            Search by roll number, filter by category or status, update status,
            or manage submitted complaints.
          </p>
        </div>
        <Link to="/submit" className="btn btn-primary">
          + Submit Complaint
        </Link>
      </div>

      <section className="card filters-card" aria-label="Search and filters">
        <div className="filters-grid">
          <div className="form-group">
            <label htmlFor="search-roll">Search by Roll Number</label>
            <input
              id="search-roll"
              type="search"
              placeholder="e.g. CS23B001"
              value={rollNumberQuery}
              onChange={(e) => setRollNumberQuery(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="filter-category">Category</label>
            <select
              id="filter-category"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="All">All Categories</option>
              {COMPLAINT_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="filter-status">Status</label>
            <select
              id="filter-status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              {COMPLAINT_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={clearFilters}
              disabled={!hasActiveFilters}
            >
              Clear Filters
            </button>
          </div>
        </div>
      </section>

      {error && (
        <div className="alert alert-error" role="alert">
          <span>{error}</span>
        </div>
      )}

      {feedback && (
        <div className="alert alert-success" role="status">
          <span>{feedback}</span>
        </div>
      )}

      <section className="card">
        <div className="card-header">
          <h2>Complaint Records</h2>
          <span className="count-pill">
            {loading
              ? 'Loading...'
              : `${complaints.length} ${
                  complaints.length === 1 ? 'complaint' : 'complaints'
                }`}
          </span>
        </div>

        {loading ? (
          <div className="loading-card">Fetching complaints...</div>
        ) : (
          <ComplaintList
            complaints={complaints}
            onStatusChange={handleStatusChange}
            onDelete={handleDelete}
            updatingId={updatingId}
            deletingId={deletingId}
          />
        )}
      </section>
    </div>
  );
}

export default Complaints;
