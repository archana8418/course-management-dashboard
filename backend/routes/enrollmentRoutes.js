const express = require("express");
const router = express.Router();
const { enrollCourse, getMyEnrollments, getAllEnrollments } = require("../controllers/enrollmentController");

router.post("/", enrollCourse);
router.get("/my/:userId", getMyEnrollments);
router.get("/", getAllEnrollments);

module.exports = router;


