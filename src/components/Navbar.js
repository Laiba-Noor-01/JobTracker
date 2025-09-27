import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="nav">
      <div className="nav-inner container">
        <h1 className="brand">Job Tracker</h1>
        <div className="nav-links">
          <NavLink to="/dashboard" className={({ isActive }) => (isActive ? "active" : "")}>Dashboard</NavLink>
          <NavLink to="/add" className={({ isActive }) => (isActive ? "active" : "")}>Add Job</NavLink>
          <NavLink to="/import-export" className={({ isActive }) => (isActive ? "active" : "")}>Export/Import</NavLink>
        </div>
      </div>
    </nav>
  );
}
