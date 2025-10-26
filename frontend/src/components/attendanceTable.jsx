export default function AttendanceTable({ attendance }) {
  if (attendance.length === 0)
    return <p className="text-gray-500 text-center">No attendance data found.</p>;

  return (
    <table className="w-full border-collapse border border-gray-300 text-center">
      <thead className="bg-gray-200">
        <tr>
          <th className="border p-2">Subject</th>
          <th className="border p-2">Date</th>
          <th className="border p-2">Status</th>
          <th className="border p-2">%</th>
        </tr>
      </thead>
      <tbody>
        {attendance.map((row, i) => (
          <tr key={i}>
            <td className="border p-2">{row.Sub_name}</td>
            <td className="border p-2">{new Date(row.Date).toLocaleDateString()}</td>
            <td className="border p-2">{row.Status}</td>
            <td className="border p-2">{row.Percentage}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
