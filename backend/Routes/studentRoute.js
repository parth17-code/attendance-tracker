import express from "express";
import {
  loginStudent,
  getStudentProfile,
  getSubjects,
  getAttendance,
  markAttendance,
  getAverageAttendance,
  registerStudent
} from "../Controllers/studentController.js";

const router = express.Router();

router.post("/login", loginStudent);
router.post("/register" , registerStudent)
router.get("/profile/:id", getStudentProfile);
router.get("/subjects", getSubjects);
router.get("/attendance/:id", getAttendance);
router.post("/attendance", markAttendance);
router.get("/attendance/average/:id", getAverageAttendance);

export default router;

