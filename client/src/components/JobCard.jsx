function formatDate(value) {
  if (!value) return 'Not set';
  return new Date(value).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function JobCard({ job, onEdit, onDelete }) {
  return (
    <article className="job-card">
      <div className="job-card-header">
        <div>
          <h3>{job.title}</h3>
          <p className="company">{job.company}</p>
        </div>
        <span className={`status-pill status-${job.status.toLowerCase()}`}>{job.status}</span>
      </div>

      <dl className="job-meta">
        <div>
          <dt>Location</dt>
          <dd>{job.location || 'Not specified'}</dd>
        </div>
        <div>
          <dt>Job type</dt>
          <dd>{job.jobType}</dd>
        </div>
        <div>
          <dt>Applied</dt>
          <dd>{formatDate(job.applicationDate)}</dd>
        </div>
        <div>
          <dt>Follow-up</dt>
          <dd>{formatDate(job.followUpDate)}</dd>
        </div>
        {job.salaryRange ? (
          <div>
            <dt>Salary range</dt>
            <dd>{job.salaryRange}</dd>
          </div>
        ) : null}
      </dl>

      {job.notes ? <p className="job-notes">{job.notes}</p> : null}

      <div className="job-actions">
        {job.jobUrl ? (
          <a className="button button-secondary button-small" href={job.jobUrl} target="_blank" rel="noreferrer">
            View job
          </a>
        ) : null}
        <button className="button button-secondary button-small" type="button" onClick={() => onEdit(job)}>
          Edit
        </button>
        <button className="button button-danger button-small" type="button" onClick={() => onDelete(job)}>
          Delete
        </button>
      </div>
    </article>
  );
}
