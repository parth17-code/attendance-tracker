import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { db } from "../db.js";
import dotenv from "dotenv";
dotenv.config();

/**
 * REGISTER a new student
 */
export const registerStudent = (req, res) => {
  const { Stud_name, Age, Gmail, Password } = req.body;

  if (!Stud_name || !Age || !Gmail || !Password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  // Check if Gmail already exists
  const checkEmailQuery = "SELECT * FROM student WHERE Gmail = ?";
  db.query(checkEmailQuery, [Gmail], async (err, data) => {
    if (err) return res.status(500).json(err);
    if (data.length > 0) return res.status(409).json({ message: "Email already registered" });

    // Hash password
    const hashedPassword = await bcrypt.hash(Password, 10);

    // Insert new student
    const insertQuery = "INSERT INTO student (Stud_name, Age, Gmail, Password) VALUES (?)";
    const values = [Stud_name, Age, Gmail, hashedPassword];

    db.query(insertQuery, [values], (err) => {
      if (err){
        console.log("DB error (insert):", err)
        return res.status(500).json(err);
      }
        
      return res.status(201).json({ message: "Student registered successfully!" });
    });
  });
};

/**
 * LOGIN existing student
 */
export const loginStudent = (req, res) => {
  const { Gmail, Password } = req.body;

  if (!Gmail || !Password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const findUserQuery = "SELECT * FROM student WHERE Gmail = ?";
  db.query(findUserQuery, [Gmail], async (err, data) => {
    if (err) return res.status(500).json(err);
    if (data.length === 0) return res.status(404).json({ message: "User not found" });

    const student = data[0];

    // Compare password
    const isMatch = await bcrypt.compare(Password, student.Password);
    if (!isMatch) return res.status(401).json({ message: "Invalid password" });

    // Generate JWT Token
    const token = jwt.sign(
      { id: student.Stud_id, name: student.Stud_name, email: student.Gmail },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    return res.json({
      message: "Login successful",
      token,
      student: {
        Stud_id: student.Stud_id,
        Stud_name: student.Stud_name,
        Gmail: student.Gmail,
        Age: student.Age,
      },
    });
  });
};

// 🔹 PROFILE
export const getStudentProfile = (req, res) => {
  const studentId = req.params.id;
  const q = "SELECT Stud_id, Stud_name, Gmail, Age FROM Student WHERE Stud_id = ?";
  db.query(q, [studentId], (err, data) => {
    if (err) return res.status(500).json(err);
    if (data.length === 0) return res.status(404).json({ message: "Student not found" });
    res.json(data[0]);
  });
};

// 🔹 ALL SUBJECTS
export const getSubjects = (req, res) => {
  const q = "SELECT * FROM Subject";
  db.query(q, (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
};

// 🔹 VIEW ATTENDANCE
export const getAttendance = (req, res) => {
  const studentId = req.params.id;
  const q = `
    SELECT s.Sub_name, a.Date, a.Status, a.Percentage
    FROM Attendance a
    JOIN Subject s ON a.Sub_id = s.Sub_id
    WHERE a.Stud_id = ?
    ORDER BY a.Date DESC;
  `;
  db.query(q, [studentId], (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
};

// 🔹 MARK ATTENDANCE (Manual Testing)
export const markAttendance = (req, res) => {
  const { Stud_id, Sub_id, Status, Percentage } = req.body;
  const q = `
    INSERT INTO Attendance (Stud_id, Sub_id, Date, Status, Percentage)
    VALUES (?, ?, CURDATE(), ?, ?)
  `;
  db.query(q, [Stud_id, Sub_id, Status, Percentage], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Attendance marked successfully!" });
  });
};

// 🔹 AVERAGE ATTENDANCE
export const getAverageAttendance = (req, res) => {
  const studentId = req.params.id;
  const q = `
    SELECT AVG(Percentage) AS Average_Percentage
    FROM Attendance
    WHERE Stud_id = ?
  `;
  db.query(q, [studentId], (err, data) => {
    if (err) return res.status(500).json(err);

    // Convert to number or 0 if null
    const avg =
      data[0].Average_Percentage === null
        ? 0
        : parseFloat(data[0].Average_Percentage);

    res.json({ average: avg });
  });
};


