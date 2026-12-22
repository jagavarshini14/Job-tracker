import { useEffect, useState } from 'react';

const STATUSES = ['Wishlist', 'Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'];
const JOB_TYPES = ['Full-time', 'Part-time', 'Internship', 'Contract', 'Freelance', 'Other'];

function toDateInput(value) {
  if (!value) return '';
  return new Date(value).toISOString().slice(0, 10);
}

function emptyForm() {
  return {
    company: '',
    title: '',
    location: '',
    jobType: 'Full-time',
    status: 'Applied',
    applicationDate: new Date().toISOString().slice(0, 10),
    followUpDate: '',
    jobUrl: '',
    salaryRange: '',
    notes: '',
  };
}

export default function JobForm({ editingJob, onSubmit, onCancel, saving }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editingJob) {
      setForm({
        company: editingJob.company || '',
        title: editingJob.title || '',
        location: editingJob.location || '',
        jobType: editingJob.jobType || 'Full-time',
        status: editingJob.status || 'Applied',
        applicationDate: toDateInput(editingJob.applicationDate),
        followUpDate: toDateInput(editingJob.followUpDate),
        jobUrl: editingJob.jobUrl || '',
        salaryRange: editingJob.salaryRange || '',
        notes: editingJob.notes || '',
      });
    } else {
      setForm(emptyForm());
    }
  }, [editingJob]);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit({
      ...form,
      followUpDate: form.followUpDate || null,
    });
  }

  return (
    <form className="panel job-form" onSubmit={handleSubmit}>
      <div className="panel-heading">
        <div>
          <p className="eyebrow">{editingJob ? 'Update application' : 'New application'}</p>
          <h2>{editingJob ? 'Edit job application' : 'Add a job application'}</h2>
        </div>
        {editingJob ? (
          <button className="button button-ghost button-small" type="button" onClick={onCancel}>
            Cancel edit
          </button>
        ) : null}
      </div>

      <div className="form-grid">
        <label>
          Company *
          <input name="company" value={form.company} onChange={updateField} placeholder="Example: TechNova" required />
        </label>

        <label>
          Job title / role *
          <input name="title" value={form.title} onChange={updateField} placeholder="Example: Frontend Developer" required />
        </label>

        <label>
          Location
          <input name="location" value={form.location} onChange={updateField} placeholder="Chennai / Remote" />
        </label>

        <label>
          Job type
          <select name="jobType" value={form.jobType} onChange={updateField}>
            {JOB_TYPES.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </label>

        <label>
          Status
          <select name="status" value={form.status} onChange={updateField}>
            {STATUSES.map((status) => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </label>

        <label>
          Salary range (optional)
          <input name="salaryRange" value={form.salaryRange} onChange={updateField} placeholder="Example: ₹4–6 LPA" />
        </label>

        <label>
          Application date
          <input name="applicationDate" type="date" value={form.applicationDate} onChange={updateField} />
        </label>

        <label>
          Deadline / follow-up date
          <input name="followUpDate" type="date" value={form.followUpDate} onChange={updateField} />
        </label>

        <label className="full-width">
          Job URL
          <input name="jobUrl" type="url" value={form.jobUrl} onChange={updateField} placeholder="https://example.com/jobs/frontend-developer" />
        </label>

        <label className="full-width">
          Notes
          <textarea
            name="notes"
            value={form.notes}
            onChange={updateField}
            rows="4"
            placeholder="Recruiter name, referral details, interview preparation notes..."
          />
        </label>
      </div>

      <button className="button" type="submit" disabled={saving}>
        {saving ? 'Saving...' : editingJob ? 'Save changes' : 'Add application'}
      </button>
    </form>
  );
}
