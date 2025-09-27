import React from "react";
import { Link } from "react-router-dom";

export default function JobCard({ job }) {
  const applied = job.applicationDate ? new Date(job.applicationDate).toLocaleDateString() : "-";
  return (
    <article className="job-card">
      <div className="job-card-main">
        <h3>{job.jobTitle || "Untitled Role"}</h3>
        <p className="muted">{job.companyName || "Company name"}</p>
        <p className="small">{job.notes ? (job.notes.length > 120 ? job.notes.slice(0, 120) + "…" : job.notes) : ""}</p>
      </div>
      <div className="job-card-side">
        <div className={`status-pill status-${(job.status || "").toLowerCase()}`}>
          {job.status}
        </div>
        <div className="applied-date">{applied}</div>
        <Link to={`/job/${job.id}`} className="link-button">Details →</Link>
      </div>
    </article>
  );
}
