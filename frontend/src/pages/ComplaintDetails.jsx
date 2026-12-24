import { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge';
import ComplaintForm from '../components/ComplaintForm';
import {
  getComplaintById,
  updateComplaint,
  deleteComplaint,
  COMPLAINT_STATUSES,
} from '../services/complaint.service';

const formatDateTime = (dateString) => {
  if (!dateString) return '—';
  return new Date(dateString).toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

function ComplaintDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [complaint, setComplaint] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState('Pending');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  const loadComplaint = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getComplaintById(id);
      setComplaint(data);
      setSelectedStatus(data.status);
    } catch (err) {
      setError(err.message || 'Unable to load complaint details.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadComplaint();
  }, [loadComplaint]);

  const handleStatusUpdate = async (newStatus) => {
    setSaving(true);
    setError('');
    setFeedback('');
    try {
      const updated = await updateComplaint(id, { status: newStatus });
      setComplaint(updated);
      setSelectedStatus(updated.status);
      setFeedback(`Complaint status updated to "${updated.status}".`);
    } catch (err) {
      setError(err.message || 'Failed to update complaint status.');
    } finally {
      setSaving(false);
    }
  };

  const handleEditSubmit = async (payload) => {
    setSaving(true);
    setError('');
    setFeedback('');
    try {
      const updated = await updateComplaint(id, payload);
      setComplaint(updated);
      setSelectedStatus(updated.status);
      setIsEditing(false);
      setFeedback('Complaint details updated successfully.');
      return true;
    } catch (err) {
      setError(err.message || 'Failed to update complaint details.');
      return false;
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      'Are you sure you want to permanently delete this complaint?'
    );
    if (!confirmed) return;

    setDeleting(true);
    setError('');
    try {
      await deleteComplaint(id);
      navigate('/complaints');
    } catch (err) {
      setError(err.message || 'Failed to delete complaint.');
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="page">
        <div className="loading-card">Loading complaint details...</div>
      </div>
    );
  }

  if (!complaint) {
    return (
      <div className="page">
        <div className="alert alert-error" role="alert">
          <span>{error || 'Complaint not found.'}</span>
        </div>
        <Link to="/complaints" className="btn btn-secondary">
          &larr; Back to All Complaints
        </Link>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <Link to="/complaints" className="back-link">
            &larr; Back to All Complaints
          </Link>
          <div className="details-title-row">
            <h1>Complaint Details</h1>
            <StatusBadge status={complaint.status} />
          </div>
          <p className="page-subtitle">Complaint ID: {complaint._id}</p>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setIsEditing((prev) => !prev)}
            disabled={saving || deleting}
          >
            {isEditing ? 'Close Editor' : 'Edit Details'}
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={handleDelete}
            disabled={saving || deleting}
          >
            {deleting ? 'Deleting...' : 'Delete Complaint'}
          </button>
        </div>
      </div>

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

      {isEditing ? (
        <section className="card">
          <h2>Edit Complaint Details</h2>
          <ComplaintForm
            initialValues={complaint}
            isEditMode
            onSubmit={handleEditSubmit}
            onCancel={() => setIsEditing(false)}
            submitting={saving}
          />
        </section>
      ) : (
        <div className="details-layout">
          <section className="card">
            <h2>Submitted Information</h2>
            <dl className="details-grid">
              <div className="detail-item">
                <dt>Student Name</dt>
                <dd>{complaint.studentName}</dd>
              </div>
              <div className="detail-item">
                <dt>Roll Number</dt>
                <dd>
                  <span className="roll-chip">{complaint.rollNumber}</span>
                </dd>
              </div>
              <div className="detail-item">
                <dt>Email Address</dt>
                <dd>{complaint.email}</dd>
              </div>
              <div className="detail-item">
                <dt>Category</dt>
                <dd>
                  <span className="category-tag">{complaint.category}</span>
                </dd>
              </div>
              <div className="detail-item detail-full">
                <dt>Location</dt>
                <dd>{complaint.location}</dd>
              </div>
              <div className="detail-item detail-full">
                <dt>Description</dt>
                <dd className="description-box">{complaint.description}</dd>
              </div>
              <div className="detail-item">
                <dt>Created At</dt>
                <dd>{formatDateTime(complaint.createdAt)}</dd>
              </div>
              <div className="detail-item">
                <dt>Last Updated</dt>
                <dd>{formatDateTime(complaint.updatedAt)}</dd>
              </div>
            </dl>
          </section>

          <aside className="card status-panel">
            <h2>Update Status</h2>
            <p className="muted-text">
              Current status is <strong>{complaint.status}</strong>. Update it
              below as the issue is addressed.
            </p>

            <div className="quick-status-buttons">
              <button
                type="button"
                className="btn btn-status-progress"
                onClick={() => handleStatusUpdate('In Progress')}
                disabled={saving || complaint.status === 'In Progress'}
              >
                Mark In Progress
              </button>
              <button
                type="button"
                className="btn btn-status-resolved"
                onClick={() => handleStatusUpdate('Resolved')}
                disabled={saving || complaint.status === 'Resolved'}
              >
                Mark Resolved
              </button>
            </div>

            <div className="divider" />

            <div className="form-group">
              <label htmlFor="detail-status-select">Or select any status</label>
              <select
                id="detail-status-select"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                disabled={saving}
              >
                {COMPLAINT_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              className="btn btn-primary btn-full"
              onClick={() => handleStatusUpdate(selectedStatus)}
              disabled={saving || selectedStatus === complaint.status}
            >
              {saving ? 'Updating Status...' : 'Save Status'}
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}

export default ComplaintDetails;
