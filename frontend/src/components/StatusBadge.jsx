function StatusBadge({ status }) {
  const statusMap = {
    Pending: 'badge badge-pending',
    'In Progress': 'badge badge-in-progress',
    Resolved: 'badge badge-resolved',
  };

  const className = statusMap[status] || 'badge badge-pending';

  return (
    <span className={className}>
      <span className="badge-dot" aria-hidden="true" />
      {status || 'Pending'}
    </span>
  );
}

export default StatusBadge;
