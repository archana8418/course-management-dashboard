import React, { useEffect, useState } from "react";
import CourseForm from "../components/CourseForm";
import CourseCard from "../components/CourseCard";
import SearchBar from "../components/SearchBar";

function CoursesPage({ refreshStats }) {
  const API_BASE = import.meta.env.VITE_API_BASE_URL;

  const [courses, setCourses] = useState([]);
  const [editingCourse, setEditingCourse] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [resetTrigger, setResetTrigger] = useState(0);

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

  const handleSaveCourse = async (courseData) => {
    try {
      let response;

      if (editingCourse) {
        response = await fetch(`${API_BASE}/courses/${editingCourse.id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(courseData),
        });
        setEditingCourse(null);
      } else {
        response = await fetch(`${API_BASE}/courses`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(courseData),
        });
      }

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Failed to save course");
        return;
      }

      fetchCourses();
      if (refreshStats) refreshStats();
      setResetTrigger((prev) => prev + 1);
    } catch (error) {
      console.error("Error saving course:", error);
      alert("Something went wrong while saving course");
    }
  };

  const handleDeleteCourse = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this course?");
    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API_BASE}/courses/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Delete failed");
        return;
      }

      fetchCourses();
      if (refreshStats) refreshStats();
    } catch (error) {
      console.error("Error deleting course:", error);
    }
  };

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <CourseForm
        onSave={handleSaveCourse}
        editingCourse={editingCourse}
        onCancel={() => setEditingCourse(null)}
        resetTrigger={resetTrigger}
      />

      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <div className="courses-grid">
        {filteredCourses.length === 0 ? (
          <p>No courses found</p>
        ) : (
          filteredCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              isAdmin={true}
              onEdit={setEditingCourse}
              onDelete={handleDeleteCourse}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default CoursesPage;