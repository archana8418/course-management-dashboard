const db = require("../config/db");

const getDashboardStats = (req, res) => {
  const stats = {};

  db.query("SELECT COUNT(*) AS totalCourses FROM courses", (err1, result1) => {
    if (err1) return res.status(500).json({ message: err1.message });
    stats.totalCourses = result1[0].totalCourses;

    db.query("SELECT COUNT(*) AS totalStudents FROM users WHERE role = 'student'", (err2, result2) => {
      if (err2) return res.status(500).json({ message: err2.message });
      stats.totalStudents = result2[0].totalStudents;

      db.query("SELECT COUNT(*) AS totalEnrollments FROM enrollments", (err3, result3) => {
        if (err3) return res.status(500).json({ message: err3.message });
        stats.totalEnrollments = result3[0].totalEnrollments;

        res.status(200).json(stats);
      });
    });
  });
};

module.exports = { getDashboardStats };


