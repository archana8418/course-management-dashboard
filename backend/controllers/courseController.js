const db = require("../config/db");

const getCourses = (req, res) => {
  const sql = "SELECT * FROM courses ORDER BY id DESC";
  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Error fetching courses", error: err.message });
    }
    res.status(200).json(result);
  });
};

const createCourse = (req, res) => {
  const { title, description, category, duration, instructor_name } = req.body;

  if (!title || !description) {
    return res.status(400).json({ message: "Title and description are required" });
  }

  const sql = `
    INSERT INTO courses (title, description, category, duration, instructor_name)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(sql, [title, description, category, duration, instructor_name], (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Error creating course", error: err.message });
    }
    res.status(201).json({ message: "Course created successfully" });
  });
};

const updateCourse = (req, res) => {
  const { id } = req.params;
  const { title, description, category, duration, instructor_name } = req.body;

  const sql = `
    UPDATE courses
    SET title = ?, description = ?, category = ?, duration = ?, instructor_name = ?
    WHERE id = ?
  `;

  db.query(sql, [title, description, category, duration, instructor_name, id], (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Error updating course", error: err.message });
    }
    res.status(200).json({ message: "Course updated successfully" });
  });
};

const deleteCourse = (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM courses WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Error deleting course", error: err.message });
    }
    res.status(200).json({ message: "Course deleted successfully" });
  });
};

module.exports = {
  getCourses,
  createCourse,
  updateCourse,
  deleteCourse,
};


