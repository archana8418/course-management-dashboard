import React, { useState } from "react";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import AdminDashboard from "./pages/AdminDashboard";
import StudentDashboard from "./pages/StudentDashboard";

function App() {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState(null);

  if (page === "register") {
    return <RegisterPage setPage={setPage} />;
  }

  if (page === "login" && !user) {
    return <LoginPage setPage={setPage} setUser={setUser} />;
  }

  if (user?.role === "admin") {
    return <AdminDashboard user={user} setPage={setPage} setUser={setUser} />;
  }

  if (user?.role === "student") {
    return <StudentDashboard user={user} setPage={setPage} setUser={setUser} />;
  }

  return <LoginPage setPage={setPage} setUser={setUser} />;
}

export default App;