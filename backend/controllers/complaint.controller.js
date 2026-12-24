const mongoose = require('mongoose');
const {
  Complaint,
  COMPLAINT_CATEGORIES,
  COMPLAINT_STATUSES,
} = require('../models/Complaint');

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const formatValidationError = (error) => {
  const messages = Object.values(error.errors).map((err) => err.message);
  return {
    message: messages.join('. '),
    errors: messages,
  };
};

// @desc    Submit a new complaint
// @route   POST /api/complaints
const createComplaint = async (req, res) => {
  try {
    const { studentName, rollNumber, email, category, location, description } =
      req.body;

    // Initial status of every new complaint must always be Pending
    const complaint = await Complaint.create({
      studentName,
      rollNumber,
      email,
      category,
      location,
      description,
      status: 'Pending',
    });

    return res.status(201).json(complaint);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json(formatValidationError(error));
    }
    console.error('Error creating complaint:', error);
    return res.status(500).json({ message: 'Failed to submit complaint' });
  }
};

// @desc    Get all complaints with optional rollNumber, category, status filters
// @route   GET /api/complaints
const getAllComplaints = async (req, res) => {
  try {
    const { rollNumber, category, status } = req.query;
    const filter = {};

    if (rollNumber && rollNumber.trim() !== '') {
      filter.rollNumber = {
        $regex: escapeRegex(rollNumber.trim()),
        $options: 'i',
      };
    }

    if (category && category.trim() !== '' && category !== 'All') {
      if (!COMPLAINT_CATEGORIES.includes(category)) {
        return res.status(400).json({
          message: `Invalid category filter. Allowed values: ${COMPLAINT_CATEGORIES.join(', ')}`,
        });
      }
      filter.category = category;
    }

    if (status && status.trim() !== '' && status !== 'All') {
      if (!COMPLAINT_STATUSES.includes(status)) {
        return res.status(400).json({
          message: `Invalid status filter. Allowed values: ${COMPLAINT_STATUSES.join(', ')}`,
        });
      }
      filter.status = status;
    }

    const complaints = await Complaint.find(filter).sort({ createdAt: -1 });
    return res.status(200).json(complaints);
  } catch (error) {
    console.error('Error fetching complaints:', error);
    return res.status(500).json({ message: 'Failed to fetch complaints' });
  }
};

// @desc    Get single complaint details by ID
// @route   GET /api/complaints/:id
const getComplaintById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid complaint ID format' });
    }

    const complaint = await Complaint.findById(id);
    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    return res.status(200).json(complaint);
  } catch (error) {
    console.error('Error fetching complaint:', error);
    return res.status(500).json({ message: 'Failed to fetch complaint details' });
  }
};

// @desc    Update complaint details or status
// @route   PUT /api/complaints/:id
const updateComplaint = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid complaint ID format' });
    }

    const allowedFields = [
      'studentName',
      'rollNumber',
      'email',
      'category',
      'location',
      'description',
      'status',
    ];

    const updates = {};
    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res
        .status(400)
        .json({ message: 'No valid fields provided for update' });
    }

    const updatedComplaint = await Complaint.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedComplaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    return res.status(200).json(updatedComplaint);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json(formatValidationError(error));
    }
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid complaint ID format' });
    }
    console.error('Error updating complaint:', error);
    return res.status(500).json({ message: 'Failed to update complaint' });
  }
};

// @desc    Delete a complaint
// @route   DELETE /api/complaints/:id
const deleteComplaint = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid complaint ID format' });
    }

    const deletedComplaint = await Complaint.findByIdAndDelete(id);
    if (!deletedComplaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    return res.status(200).json({
      message: 'Complaint deleted successfully',
      id: deletedComplaint._id,
    });
  } catch (error) {
    console.error('Error deleting complaint:', error);
    return res.status(500).json({ message: 'Failed to delete complaint' });
  }
};

module.exports = {
  createComplaint,
  getAllComplaints,
  getComplaintById,
  updateComplaint,
  deleteComplaint,
};
