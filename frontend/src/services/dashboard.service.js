const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(
  /\/+$/,
  ''
);

const DASHBOARD_URL = `${API_BASE_URL}/api/dashboard`;

export const getDashboardStats = async () => {
  const response = await fetch(DASHBOARD_URL);

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    throw new Error(
      data?.message || `Failed to load dashboard stats (${response.status})`
    );
  }

  return data;
};
