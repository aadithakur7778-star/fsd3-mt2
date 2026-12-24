import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';
import { COMPLAINT_STATUSES } from '../services/complaint.service';

const formatDate = (dateString) => {
  if (!dateString) return '—';
  return new Date(dateString).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

function ComplaintList({
  complaints,
  onStatusChange,
  onDelete,
  updatingId = null,
  deletingId = null,
  compact = false,
}) {
  if (!complaints || complaints.length === 0) {
    return (
      <div className="empty-state">
        <h3>No complaints found</h3>
        <p>
          {compact
            ? 'No complaints have been submitted yet.'
            : 'Try adjusting your search or filter criteria, or submit a new complaint.'}
        </p>
        <Link to="/submit" className="btn btn-primary">
          Submit a Complaint
        </Link>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="complaints-table">
        <thead>
          <tr>
            <th>Roll Number</th>
            <th>Student</th>
            <th>Category</th>
            <th>Location</th>
            <th>Status</th>
            <th>Submitted</th>
            <th className="actions-col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {complaints.map((complaint) => {
            const isUpdating = updatingId === complaint._id;
            const isDeleting = deletingId === complaint._id;

            return (
              <tr key={complaint._id}>
                <td>
                  <span className="roll-chip">{complaint.rollNumber}</span>
                </td>
                <td>
                  <div className="student-cell">
                    <span className="student-name">{complaint.studentName}</span>
                    {!compact && (
                      <span className="student-email">{complaint.email}</span>
                    )}
                  </div>
                </td>
                <td>
                  <span className="category-tag">{complaint.category}</span>
                </td>
                <td className="location-cell">{complaint.location}</td>
                <td>
                  {compact || !onStatusChange ? (
                    <StatusBadge status={complaint.status} />
                  ) : (
                    <div className="status-control">
                      <StatusBadge status={complaint.status} />
                      <select
                        aria-label={`Update status for ${complaint.studentName}`}
                        value={complaint.status}
                        onChange={(e) =>
                          onStatusChange(complaint._id, e.target.value)
                        }
                        disabled={isUpdating || isDeleting}
                        className="inline-status-select"
                      >
                        {COMPLAINT_STATUSES.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </td>
                <td className="date-cell">{formatDate(complaint.createdAt)}</td>
                <td className="actions-col">
                  <div className="row-actions">
                    <Link
                      to={`/complaints/${complaint._id}`}
                      className="btn btn-sm btn-secondary"
                    >
                      View
                    </Link>
                    {!compact && onDelete && (
                      <button
                        type="button"
                        className="btn btn-sm btn-danger"
                        onClick={() => onDelete(complaint)}
                        disabled={isDeleting || isUpdating}
                      >
                        {isDeleting ? 'Deleting...' : 'Delete'}
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default ComplaintList;
