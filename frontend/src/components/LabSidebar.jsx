import React from "react";
import { Link } from "react-router-dom";

function LabSidebar() {
  return (
    <div
      style={{
        width: "250px",
        minHeight: "100vh",
        background: "#343a40",
        color: "#fff",
      }}
    >
      <h4 className="p-3">Lab System</h4>

      <ul className="list-group">
        <Link
          className="list-group-item"
          to="/dashboard"
        >
          Dashboard
        </Link>

        <Link
          className="list-group-item"
          to="/add-lab-request"
        >
          Add Lab Request
        </Link>

        <Link
          className="list-group-item"
          to="/lab-requests"
        >
          Lab Requests
        </Link>

        <Link
          className="list-group-item"
          to="/lab-results"
        >
          Lab Results
        </Link>

        <Link
          className="list-group-item"
          to="/lab-reports"
        >
          Lab Reports
        </Link>
      </ul>
    </div>
  );
}

export default LabSidebar;