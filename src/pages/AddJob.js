import React, { useState, useContext } from "react";
import JobsContext from "../context/JobsContext";
import { useNavigate } from "react-router-dom";

const STATUS_OPTIONS = ["Applied", "Interviewing", "Offer", "Rejected"];

export default function AddJob() {
  const { addJob } = useContext(JobsContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    companyName: "",
    jobTitle: "",
    status: "Applied",
    applicationDate: new Date().toISOString().slice(0, 10),
    notes: ""
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function onSubmit(e) {
    e.preventDefault();
    if (!form.companyName.trim() || !form.jobTitle.trim()) {
      alert("Please enter company name and job title.");
      return;
    }
    const created = addJob(form);
    navigate(`/job/${created.id}`);
  }

  return (
    <div className="page">
      <h2>Add Job Application</h2>
      <form className="card form-card" onSubmit={onSubmit}>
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
          <input name="applicationDate" type="date" value={form.applicationDate} onChange={handleChange} className="input" />
        </label>

        <label>
          Notes
          <textarea name="notes" value={form.notes} onChange={handleChange} className="textarea" rows={6} />
        </label>

        <div className="form-actions">
          <button type="submit" className="btn">Save & View</button>
        </div>
      </form>
    </div>
  );
}
