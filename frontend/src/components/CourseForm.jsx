import React, { useEffect, useState } from "react";

function CourseForm({ onSave, editingCourse, onCancel, resetTrigger }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    duration: "",
    instructor_name: "",
  });

  useEffect(() => {
    if (editingCourse) {
      setFormData({
        title: editingCourse.title || "",
        description: editingCourse.description || "",
        category: editingCourse.category || "",
        duration: editingCourse.duration || "",
        instructor_name: editingCourse.instructor_name || "",
      });
    } else {
      setFormData({
        title: "",
        description: "",
        category: "",
        duration: "",
        instructor_name: "",
      });
    }
  }, [editingCourse, resetTrigger]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form className="course-form" onSubmit={handleSubmit}>
      <h2>{editingCourse ? "Edit Course" : "Add New Course"}</h2>

      <input
        type="text"
        name="title"
        placeholder="Course title"
        value={formData.title}
        onChange={handleChange}
        required
      />

      <textarea
        name="description"
        placeholder="Course description"
        value={formData.description}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="category"
        placeholder="Category"
        value={formData.category}
        onChange={handleChange}
      />

      <input
        type="text"
        name="duration"
        placeholder="Duration"
        value={formData.duration}
        onChange={handleChange}
      />

      <input
        type="text"
        name="instructor_name"
        placeholder="Instructor name"
        value={formData.instructor_name}
        onChange={handleChange}
      />

      <div className="form-actions">
        <button type="submit">
          {editingCourse ? "Update Course" : "Create Course"}
        </button>

        {editingCourse && (
          <button type="button" className="cancel-btn" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default CourseForm;


