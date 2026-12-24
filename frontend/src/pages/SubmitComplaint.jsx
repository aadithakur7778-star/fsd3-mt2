import { useState } from 'react';
import { Link } from 'react-router-dom';
import ComplaintForm from '../components/ComplaintForm';
import { createComplaint } from '../services/complaint.service';

function SubmitComplaint() {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedComplaint, setSubmittedComplaint] = useState(null);

  const handleCreate = async (payload) => {
    setSubmitting(true);
    setError('');
    setSubmittedComplaint(null);

    try {
      const created = await createComplaint(payload);
      setSubmittedComplaint(created);
      return true;
    } catch (err) {
      setError(err.message || 'Failed to submit complaint. Please try again.');
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Submit Complaint</h1>
          <p className="page-subtitle">
            Report issues in classrooms, laboratories, libraries, washrooms,
            electricity, internet, or other campus facilities.
          </p>
        </div>
        <Link to="/complaints" className="btn btn-secondary">
          View All Complaints
        </Link>
      </div>

      {error && (
        <div className="alert alert-error" role="alert">
          <span>{error}</span>
        </div>
      )}

      {submittedComplaint && (
        <div className="alert alert-success" role="status">
          <div>
            <strong>Complaint submitted successfully!</strong> Your complaint for{' '}
            <em>{submittedComplaint.location}</em> ({submittedComplaint.category})
            has been recorded with status <strong>{submittedComplaint.status}</strong>.
          </div>
          <div className="alert-actions">
            <Link
              to={`/complaints/${submittedComplaint._id}`}
              className="btn btn-sm btn-primary"
            >
              View Details
            </Link>
            <Link to="/complaints" className="btn btn-sm btn-secondary">
              All Complaints
            </Link>
          </div>
        </div>
      )}

      <section className="card">
        <ComplaintForm onSubmit={handleCreate} submitting={submitting} />
      </section>
    </div>
  );
}

export default SubmitComplaint;
