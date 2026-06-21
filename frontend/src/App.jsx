import { useState, useEffect } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import axios from "axios";
import Login from "./pages/Login";
import CreateFax from "./pages/CreateFax";
import Faxes from "./pages/Faxes";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = sessionStorage.getItem("token");

    if (!token) {
      setLoading(false);
      return;
    }

    axios.get("http://localhost:5000/api/auth/verify", {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then((res) => {
      setUser(res.data.user);
    })
    .catch(() => {
      sessionStorage.clear();
      setUser(null);
    })
    .finally(() => {
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100vh", color: "var(--color-text-secondary)", fontFamily: "var(--font-sans)" }}>
        Loading...
      </div>
    );
  }

  const role = user?.role?.toLowerCase().trim();

  if (!user || !role) {
    return (
      <Routes>
        <Route path="*" element={<Login setUser={setUser} navigate={navigate} />} />
      </Routes>
    );
  }

  if (role.includes("maktab")) {
    return (
      <Routes>
        <Route path="/faxes" element={<Faxes user={user} navigate={navigate} />} />
        <Route path="/create" element={<CreateFax navigate={navigate} />} />
        <Route index element={<Navigate to="/faxes" replace />} />
        <Route path="*" element={<Navigate to="/faxes" replace />} />
      </Routes>
    );
  }

  if (role.includes("kbeer")) {
    return (
      <Routes>
        <Route path="/faxes" element={<Faxes user={user} navigate={navigate} />} />
        <Route index element={<Navigate to="/faxes" replace />} />
        <Route path="*" element={<Navigate to="/faxes" replace />} />
      </Routes>
    );
  }

  return <Login setUser={setUser} navigate={navigate} />;
}

export default App;