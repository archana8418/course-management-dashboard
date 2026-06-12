import React, { useEffect, useState } from "react";
import StatsCard from "../components/StatsCard";
import CoursesPage from "./CoursesPage";

function AdminDashboard({ user, setUser, setPage }) {
  const API_BASE = import.meta.env.VITE_API_BASE_URL;

  const [stats, setStats] = useState({
    totalCourses: 0,
    totalStudents: 0,
    totalEnrollments: 0,
  });

  const [activeTab, setActiveTab] = useState("dashboard");

  const fetchStats = async () => {
    try {
      const response = await fetch(`${API_BASE}/dashboard/stats`);
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleLogout = () => {
    setUser(null);
    setPage("login");
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === "dashboard") {
      fetchStats();
    }
  };

  return (
    <div className="dashboard-container">
      <div className="top-bar">
        <h1>Admin Dashboard</h1>
        <div className="top-bar-right">
          <span>Welcome, {user.name}</span>
          <button className="secondary-btn" onClick={() => handleTabChange("dashboard")}>
            Dashboard
          </button>
          <button className="secondary-btn" onClick={() => handleTabChange("courses")}>
            Courses
          </button>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      {activeTab === "dashboard" && (
        <>
          <div className="stats-grid">
            <StatsCard title="Total Courses" value={stats.totalCourses} color="#4CAF50" />
            <StatsCard title="Total Students" value={stats.totalStudents} color="#2196F3" />
            <StatsCard title="Total Enrollments" value={stats.totalEnrollments} color="#FF9800" />
          </div>

          <div className="dashboard-info-box">
            <h2>Quick Overview</h2>
            <p>This admin panel allows you to manage courses, monitor students, and track enrollments.</p>
          </div>
        </>
      )}

      {activeTab === "courses" && <CoursesPage refreshStats={fetchStats} />}
    </div>
  );
}

export default AdminDashboard;