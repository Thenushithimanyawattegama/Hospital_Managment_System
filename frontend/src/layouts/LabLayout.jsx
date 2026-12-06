import React from "react";
import LabSidebar from "../components/LabSidebar";

function LabLayout({ children }) {
  return (
    <div className="d-flex">
      <LabSidebar />

      <div className="p-4 w-100">
        {children}
      </div>
    </div>
  );
}

export default LabLayout;