import React, { useEffect, useState } from "react";

function MyEnrollmentsPage({ user }) {
  const API_BASE = import.meta.env.VITE_API_BASE_URL;
  const [enrollments, setEnrollments] = useState([]);

  const fetchMyEnrollments = async () => {
    try {
      const response = await fetch(`${API_BASE}/enrollments/my/${user.id}`);
      const data = await response.json();
      setEnrollments(data);
    } catch (error) {
      console.error("Error fetching my enrollments:", error);
    }
  };

  useEffect(() => {
    fetchMyEnrollments();
  }, []);

  return (
    <div>
      <h2>My Enrollments</h2>

      <div className="courses-grid">
        {enrollments.length === 0 ? (
          <p>No enrolled courses yet</p>
        ) : (
          enrollments.map((item) => (
            <div key={item.id} className="course-card">
              <h3>{item.title}</h3>
              <p><strong>Category:</strong> {item.category}</p>
              <p><strong>Duration:</strong> {item.duration}</p>
              <p><strong>Instructor:</strong> {item.instructor_name}</p>
              <p><strong>Status:</strong> <span className="status-badge">{item.status}</span></p>

              <div className="progress-section">
                <div className="progress-label">
                  Progress: {item.progress_percent}%
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${item.progress_percent}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default MyEnrollmentsPage;


