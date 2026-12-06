import { Navigate } from "react-router-dom";

export const ProtectedRoute = ({ children, allowedRole }) => {
  const role = localStorage.getItem("role");

  // ❌ not logged in
  if (!role) {
    return <Navigate to="/login" />;
  }

  // ❌ wrong role
  if (role !== allowedRole) {
    return <Navigate to={`/${role}`} />;
  }

  // ✅ allowed
  return children;
};