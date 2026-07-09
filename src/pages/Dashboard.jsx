import { useEffect, useState } from "react";
import client from "../api/client";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [ping, setPing] = useState(null);

  // Calls the protected /api/ping/ endpoint to prove the token works.
  useEffect(() => {
    client.get("/ping/").then((res) => setPing(res.data)).catch(() => {});
  }, []);

  return (
    <div className="card">
      <p className="eyebrow">protected route</p>
      <h1>Welcome, {user?.username}</h1>
      <p className="muted">
        You're authenticated. This page is gated by <code>ProtectedRoute</code>,
        and the request below carried your Bearer token.
      </p>
      <pre className="response">
        {ping ? JSON.stringify(ping, null, 2) : "Calling /api/ping/ …"}
      </pre>
      <button className="ghost" onClick={logout}>
        Log out
      </button>
    </div>
  );
}
