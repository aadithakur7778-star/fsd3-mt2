import { useState, useEffect } from 'react';
import {
  COMPLAINT_CATEGORIES,
  COMPLAINT_STATUSES,
} from '../services/complaint.service';

const EMPTY_FORM = {
  studentName: '',
  rollNumber: '',
  email: '',
  category: 'Classroom',
  location: '',
  description: '',
  status: 'Pending',
};

function ComplaintForm({
  initialValues = null,
  isEditMode = false,
  onSubmit,
  onCancel = null,
  submitting = false,
}) {
  const [formData, setFormData] = useState(
    initialValues ? { ...EMPTY_FORM, ...initialValues } : EMPTY_FORM
  );
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    if (initialValues) {
      setFormData({ ...EMPTY_FORM, ...initialValues });
    }
  }, [initialValues]);

  const validate = () => {
    const errors = {};

    if (!formData.studentName.trim() || formData.studentName.trim().length < 2) {
      errors.studentName = 'Please enter a valid student name (min 2 characters).';
    }

    if (!formData.rollNumber.trim()) {
      errors.rollNumber = 'Roll number is required.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }

    if (!COMPLAINT_CATEGORIES.includes(formData.category)) {
      errors.category = 'Please select a valid complaint category.';
    }

    if (!formData.location.trim() || formData.location.trim().length < 2) {
      errors.location = 'Please specify the facility location (min 2 characters).';
    }

    if (!formData.description.trim() || formData.description.trim().length < 10) {
      errors.description = 'Description must be at least 10 characters long.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      studentName: formData.studentName.trim(),
      rollNumber: formData.rollNumber.trim(),
      email: formData.email.trim(),
      category: formData.category,
      location: formData.location.trim(),
      description: formData.description.trim(),
    };

    if (isEditMode) {
      payload.status = formData.status;
    }

    const succeeded = await onSubmit(payload);
    if (succeeded && !isEditMode) {
      setFormData(EMPTY_FORM);
      setFieldErrors({});
    }
  };

  return (
    <form className="complaint-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="studentName">
            Student Name <span className="required">*</span>
          </label>
          <input
            id="studentName"
            name="studentName"
            type="text"
            value={formData.studentName}
            onChange={handleChange}
            placeholder="e.g. Aarav Sharma"
            className={fieldErrors.studentName ? 'input-error' : ''}
            maxLength={100}
            required
          />
          {fieldErrors.studentName && (
            <span className="error-text">{fieldErrors.studentName}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="rollNumber">
            Roll Number <span className="required">*</span>
          </label>
          <input
            id="rollNumber"
            name="rollNumber"
            type="text"
            value={formData.rollNumber}
            onChange={handleChange}
            placeholder="e.g. CS23B001"
            className={fieldErrors.rollNumber ? 'input-error' : ''}
            maxLength={30}
            required
          />
          {fieldErrors.rollNumber && (
            <span className="error-text">{fieldErrors.rollNumber}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email">
            Email Address <span className="required">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="e.g. student@campus.edu"
            className={fieldErrors.email ? 'input-error' : ''}
            required
          />
          {fieldErrors.email && (
            <span className="error-text">{fieldErrors.email}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="category">
            Complaint Category <span className="required">*</span>
          </label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className={fieldErrors.category ? 'input-error' : ''}
            required
          >
            {COMPLAINT_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {fieldErrors.category && (
            <span className="error-text">{fieldErrors.category}</span>
          )}
        </div>

        <div className="form-group form-group-full">
          <label htmlFor="location">
            Location <span className="required">*</span>
          </label>
          <input
            id="location"
            name="location"
            type="text"
            value={formData.location}
            onChange={handleChange}
            placeholder="e.g. Academic Block B, Room 204"
            className={fieldErrors.location ? 'input-error' : ''}
            maxLength={150}
            required
          />
          {fieldErrors.location && (
            <span className="error-text">{fieldErrors.location}</span>
          )}
        </div>

        {isEditMode && (
          <div className="form-group form-group-full">
            <label htmlFor="status">Status</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              {COMPLAINT_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="form-group form-group-full">
          <label htmlFor="description">
            Description <span className="required">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            rows="4"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe the facility issue clearly (at least 10 characters)..."
            className={fieldErrors.description ? 'input-error' : ''}
            maxLength={1000}
            required
          />
          <div className="field-meta">
            {fieldErrors.description ? (
              <span className="error-text">{fieldErrors.description}</span>
            ) : (
              <span className="helper-text">
                Include any helpful details such as equipment number or urgency.
              </span>
            )}
            <span className="char-count">{formData.description.length}/1000</span>
          </div>
        </div>
      </div>

      {!isEditMode && (
        <p className="info-note">
          Every newly submitted complaint starts with status{' '}
          <strong>Pending</strong>.
        </p>
      )}

      <div className="form-actions">
        {onCancel && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={submitting}
          >
            Cancel
          </button>
        )}
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting
            ? isEditMode
              ? 'Saving Changes...'
              : 'Submitting...'
            : isEditMode
            ? 'Save Changes'
            : 'Submit Complaint'}
        </button>
      </div>
    </form>
  );
}

export default ComplaintForm;
