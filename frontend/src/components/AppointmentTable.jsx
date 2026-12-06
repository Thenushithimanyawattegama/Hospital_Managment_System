export default function AppointmentTable({ data }) {
  return (
    <table border="1" width="100%" cellPadding="10">
      <thead>
        <tr>
          <th>ID</th>
          <th>Patient ID</th>
          <th>Date</th>
          <th>Time</th>
          <th>Status</th>
        </tr>
      </thead>

      <tbody>
        {data.map((a) => (
          <tr key={a.id}>
            <td>{a.id}</td>
            <td>{a.patient_id}</td>
            <td>{a.appointment_date}</td>
            <td>{a.appointment_time}</td>
            <td>{a.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}