import React, { useEffect, useState } from "react";
import CourseCard from "../components/CourseCard";
import SearchBar from "../components/SearchBar";
import MyEnrollmentsPage from "./MyEnrollmentsPage";

function StudentDashboard({ user, setUser, setPage }) {
  const API_BASE = import.meta.env.VITE_API_BASE_URL;

  const [courses, setCourses] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showMyEnrollments, setShowMyEnrollments] = useState(false);

  const fetchCourses = async () => {
    try {
      const response = await fetch(`${API_BASE}/courses`);
      const data = await response.json();
      setCourses(data);
    } catch (error) {
      console.error("Error fetching courses:", error);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleEnroll = async (courseId) => {
    try {
      const response = await fetch(`${API_BASE}/enrollments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          user_id: user.id,
          course_id: courseId
        })
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Enrollment failed");
        return;
      }

      alert("Enrollment successful");
    } catch (error) {
      console.error("Error enrolling:", error);
      alert("Something went wrong");
    }
  };

  const handleLogout = () => {
    setUser(null);
    setPage("login");
  };

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="dashboard-container">
      <div className="top-bar">
        <h1>Student Dashboard</h1>
        <div className="top-bar-right">
          <span>Welcome, {user.name}</span>
          <button className="secondary-btn" onClick={() => setShowMyEnrollments(!showMyEnrollments)}>
            {showMyEnrollments ? "View Courses" : "My Enrollments"}
          </button>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </div>

      {showMyEnrollments ? (
        <MyEnrollmentsPage user={user} />
      ) : (
        <>
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

          <div className="courses-grid">
            {filteredCourses.length === 0 ? (
              <p>No courses found</p>
            ) : (
              filteredCourses.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  isAdmin={false}
                  onEnroll={handleEnroll}
                />
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default StudentDashboard;


