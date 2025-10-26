import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import AttendanceTable from "../components/attendanceTable";

export default function dashboard() {
  const [student, setStudent] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [average, setAverage] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("student"));
    if (!stored) return navigate("/");
    setStudent(stored);

    const fetchData = async () => {
      const subRes = await api.get("/subjects");
      const attRes = await api.get(`/attendance/${stored.Stud_id}`);
      const avgRes = await api.get(`/attendance/average/${stored.Stud_id}`);
      setSubjects(subRes.data);
      setAttendance(attRes.data);
      setAverage(avgRes.data.average);
    };
    fetchData();
  }, [navigate]);

  const handleMarkAttendance = async () => {
    if (!selectedSubject) return alert("Select a subject first!");
    await api.post("/attendance", {
      Stud_id: student.Stud_id,
      Sub_id: selectedSubject,
      Status: "Present",
      Percentage: 100,
    });
    alert("Attendance marked!");
    const res = await api.get(`/attendance/${student.Stud_id}`);
    setAttendance(res.data);
  };

  if (!student) return null;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-2xl shadow-md">
        <h1 className="text-2xl font-bold mb-2 text-center text-indigo-700">
          Welcome, {student.Stud_name}
        </h1>
        <p className="text-center mb-4 text-gray-500">{student.Gmail}</p>

        <div className="flex justify-between items-center mb-6">
          <p className="font-semibold">
            Average Attendance:{" "}
            <span className="text-indigo-600">
              {average ? average.toFixed(2) + "%" : "No data"}
            </span>
          </p>
          <button
            className="bg-red-500 text-white px-3 py-1 rounded"
            onClick={() => {
              localStorage.clear();
              navigate("/");
            }}
          >
            Logout
          </button>
        </div>

        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-2">Mark Attendance</h2>
          <div className="flex gap-2">
            <select
              className="border p-2 flex-grow rounded"
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
            >
              <option value="">Select Subject</option>
              {subjects.map((s) => (
                <option key={s.Sub_id} value={s.Sub_id}>
                  {s.Sub_name}
                </option>
              ))}
            </select>
            <button
              onClick={handleMarkAttendance}
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
            >
              Mark
            </button>
          </div>
        </div>

        <AttendanceTable attendance={attendance} />
      </div>
    </div>
  );
}
