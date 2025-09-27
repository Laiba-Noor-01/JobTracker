import React, { useContext, useRef } from "react";
import JobsContext from "../context/JobsContext";

export default function ImportExport() {
  const { jobs, setJobs } = useContext(JobsContext);
  const fileRef = useRef();

  function exportJson() {
    const blob = new Blob([JSON.stringify(jobs, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `jobs-export-${new Date().toISOString().slice(0,10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function onImport(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (!Array.isArray(parsed)) {
          alert("Invalid format: JSON should be an array of job objects.");
          return;
        }
        setJobs(parsed);
        alert("Imported jobs successfully.");
      } catch (err) {
        alert("Failed to import: " + err.message);
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  }

  return (
    <div className="page">
      <h2>Export / Import Jobs</h2>
      <div className="card">
        <p>Export all jobs to a JSON file that you can save. You can later import this file to restore jobs.</p>
        <div className="row" style={{ display: "flex", gap: 8, marginTop: 12 }}>
          <button className="btn" onClick={exportJson}>Export JSON</button>
          <div>
            <input ref={fileRef} id="file" type="file" accept="application/json" onChange={onImport} style={{display: "none"}} />
            <button className="btn muted" onClick={() => fileRef.current.click()}>Import JSON</button>
          </div>
        </div>
      </div>
    </div>
  );
}
