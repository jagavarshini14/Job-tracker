const STATUSES = ['Wishlist', 'Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'];

export default function StatsCards({ stats }) {
  if (!stats) return null;

  return (
    <section aria-label="Application statistics">
      <div className="total-card">
        <div>
          <p className="eyebrow">Total applications</p>
          <strong>{stats.total}</strong>
        </div>
        <p>Keep every opportunity organised from wishlist to offer.</p>
      </div>

      <div className="stats-grid">
        {STATUSES.map((status) => (
          <article className="stat-card" key={status}>
            <span className={`status-dot status-${status.toLowerCase()}`} />
            <p>{status}</p>
            <strong>{stats.byStatus?.[status] || 0}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}
