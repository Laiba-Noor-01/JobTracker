import React, { useContext, useMemo, useState } from "react";
import JobsContext from "../context/JobsContext";
import { Link } from "react-router-dom";
import JobCard from "../components/JobCard";

export default function Dashboard() {
  const { jobs } = useContext(JobsContext);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  const statuses = ["All", "Applied", "Interviewing", "Offer", "Rejected"];

  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();
    return jobs.filter((j) => {
      if (filterStatus !== "All" && j.status !== filterStatus) return false;
      if (!s) return true;
      return (
        (j.companyName || "").toLowerCase().includes(s) ||
        (j.jobTitle || "").toLowerCase().includes(s) ||
        (j.notes || "").toLowerCase().includes(s)
      );
    });
  }, [jobs, search, filterStatus]);

  return (
    <div className="page">
      <header className="page-header">
        <h2>Dashboard</h2>
        <div className="header-actions">
          <input
            aria-label="Search"
            placeholder="Search company, title or notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input"
          />
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="select">
            {statuses.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <Link to="/add" className="btn">+ Add</Link>
        </div>
      </header>

      <section className="list-grid">
        {filtered.length === 0 ? (
          <div className="empty">
            <p>No job applications yet. Click <Link to="/add">Add Job</Link> to create one.</p>
          </div>
        ) : (
          filtered.map((job) => <JobCard key={job.id} job={job} />)
        )}
      </section>
    </div>
  );
}
