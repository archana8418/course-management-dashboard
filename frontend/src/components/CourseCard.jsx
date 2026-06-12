import React from "react";

function CourseCard({ course, isAdmin, onEdit, onDelete, onEnroll }) {
  return (
    <div className="course-card">
      <h3>{course.title}</h3>
      <p><strong>Category:</strong> {course.category || "N/A"}</p>
      <p><strong>Duration:</strong> {course.duration || "N/A"}</p>
      <p><strong>Instructor:</strong> {course.instructor_name || "N/A"}</p>
      <p className="course-description">{course.description}</p>

      <div className="course-card-actions">
        {isAdmin ? (
          <>
            <button className="edit-btn" onClick={() => onEdit(course)}>Edit</button>
            <button className="delete-btn" onClick={() => onDelete(course.id)}>Delete</button>
          </>
        ) : (
          <button className="enroll-btn" onClick={() => onEnroll(course.id)}>Enroll</button>
        )}
      </div>
    </div>
  );
}

export default CourseCard;


