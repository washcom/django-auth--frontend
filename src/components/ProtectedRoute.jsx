import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Wrap any route that requires a logged-in user. Redirects to /login otherwise.
export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <p className="status">Checking session…</p>;
  return user ? children : <Navigate to="/login" replace />;
}
