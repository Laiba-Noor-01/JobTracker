import React, { useContext, useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import JobsContext from "../context/JobsContext";

const STATUS_OPTIONS = ["Applied", "Interviewing", "Offer", "Rejected"];

export default function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { jobs, updateJob, deleteJob } = useContext(JobsContext);

  const initial = jobs.find((j) => j.id === id);

  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(() => initial || null);

  useEffect(() => {
    setForm(initial || null);
  }, [initial]);

  if (!form) {
    return (
      <div className="page">
        <h2>Job not found</h2>
        <p>Seems like this job doesn't exist. It might have been deleted.</p>
      </div>
    );
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function onSave(e) {
    e.preventDefault();
    updateJob(form);
    setEditing(false);
  }

  function onDelete() {
    if (!window.confirm("Delete this job? This action cannot be undone.")) return;
    deleteJob(form.id);
    navigate("/dashboard");
  }

  return (
    <div className="page">
      <div className="detail-header">
        <h2>{form.jobTitle}</h2>
        <div className="detail-actions">
          <button onClick={() => setEditing((v) => !v)} className="btn small">{editing ? "Cancel" : "Edit"}</button>
          <button onClick={onDelete} className="btn danger small">Delete</button>
        </div>
      </div>

      {!editing ? (
        <div className="card">
          <p><strong>Company:</strong> {form.companyName}</p>
          <p><strong>Status:</strong> <span className={`status-pill status-${form.status.toLowerCase()}`}>{form.status}</span></p>
          <p><strong>Applied on:</strong> {form.applicationDate ? new Date(form.applicationDate).toLocaleDateString() : "-"}</p>
          <p><strong>Notes:</strong></p>
          <div className="notes">{form.notes || <em>No notes</em>}</div>
        </div>
      ) : (
        <form className="card form-card" onSubmit={onSave}>
          <label>
            Company name
            <input name="companyName" value={form.companyName} onChange={handleChange} className="input" />
          </label>

          <label>
            Job title
            <input name="jobTitle" value={form.jobTitle} onChange={handleChange} className="input" />
          </label>

          <label>
            Status
            <select name="status" value={form.status} onChange={handleChange} className="select">
              {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </label>

          <label>
            Application date
            <input name="applicationDate" type="date" value={form.applicationDate?.slice(0,10) || ""} onChange={handleChange} className="input" />
          </label>

          <label>
            Notes
            <textarea name="notes" value={form.notes} onChange={handleChange} className="textarea" rows={6} />
          </label>

          <div className="form-actions">
            <button type="submit" className="btn">Save</button>
            <button type="button" onClick={() => { setEditing(false); }} className="btn muted">Cancel</button>
          </div>
        </form>
      )}
    </div>
  );
}
