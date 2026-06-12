const db = require("../config/db");

const enrollCourse = (req, res) => {
  const { user_id, course_id } = req.body;

  const checkSql = "SELECT * FROM enrollments WHERE user_id = ? AND course_id = ?";
  db.query(checkSql, [user_id, course_id], (checkErr, checkResult) => {
    if (checkErr) {
      return res.status(500).json({ message: "Error checking enrollment", error: checkErr.message });
    }

    if (checkResult.length > 0) {
      return res.status(400).json({ message: "Already enrolled in this course" });
    }

    const sql = "INSERT INTO enrollments (user_id, course_id) VALUES (?, ?)";
    db.query(sql, [user_id, course_id], (err, result) => {
      if (err) {
        return res.status(500).json({ message: "Enrollment failed", error: err.message });
      }

      res.status(201).json({ message: "Enrollment successful" });
    });
  });
};

const getMyEnrollments = (req, res) => {
  const { userId } = req.params;

  const sql = `
    SELECT e.id, e.status, e.progress_percent, c.title, c.description, c.category, c.duration, c.instructor_name
    FROM enrollments e
    JOIN courses c ON e.course_id = c.id
    WHERE e.user_id = ?
    ORDER BY e.id DESC
  `;

  db.query(sql, [userId], (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Error fetching enrollments", error: err.message });
    }
    res.status(200).json(result);
  });
};

const getAllEnrollments = (req, res) => {
  const sql = `
    SELECT e.id, u.name AS student_name, u.email, c.title AS course_title, e.status, e.progress_percent
    FROM enrollments e
    JOIN users u ON e.user_id = u.id
    JOIN courses c ON e.course_id = c.id
    ORDER BY e.id DESC
  `;

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Error fetching all enrollments", error: err.message });
    }
    res.status(200).json(result);
  });
};

module.exports = {
  enrollCourse,
  getMyEnrollments,
  getAllEnrollments,
};


