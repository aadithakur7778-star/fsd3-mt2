const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(
  /\/+$/,
  ''
);

const COMPLAINTS_URL = `${API_BASE_URL}/api/complaints`;

export const COMPLAINT_CATEGORIES = [
  'Classroom',
  'Laboratory',
  'Library',
  'Washroom',
  'Electricity',
  'Internet',
  'Other',
];

export const COMPLAINT_STATUSES = ['Pending', 'In Progress', 'Resolved'];

const handleResponse = async (response) => {
  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const message =
      data?.message || `Request failed with status ${response.status}`;
    throw new Error(message);
  }

  return data;
};

export const getComplaints = async (filters = {}) => {
  const params = new URLSearchParams();

  if (filters.rollNumber && filters.rollNumber.trim() !== '') {
    params.append('rollNumber', filters.rollNumber.trim());
  }
  if (filters.category && filters.category !== 'All') {
    params.append('category', filters.category);
  }
  if (filters.status && filters.status !== 'All') {
    params.append('status', filters.status);
  }

  const queryString = params.toString();
  const url = queryString ? `${COMPLAINTS_URL}?${queryString}` : COMPLAINTS_URL;

  const response = await fetch(url);
  return handleResponse(response);
};

export const getComplaintById = async (id) => {
  const response = await fetch(`${COMPLAINTS_URL}/${id}`);
  return handleResponse(response);
};

export const createComplaint = async (complaintData) => {
  const response = await fetch(COMPLAINTS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(complaintData),
  });
  return handleResponse(response);
};

export const updateComplaint = async (id, updateData) => {
  const response = await fetch(`${COMPLAINTS_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updateData),
  });
  return handleResponse(response);
};

export const deleteComplaint = async (id) => {
  const response = await fetch(`${COMPLAINTS_URL}/${id}`, {
    method: 'DELETE',
  });
  return handleResponse(response);
};
