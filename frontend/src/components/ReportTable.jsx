export default function ReportTable({ data }) {
  return (
    <table border="1" width="100%" cellPadding="10">
      <thead>
        <tr>
          <th>ID</th>
          <th>Patient ID</th>
          <th>File</th>
          <th>Date</th>
        </tr>
      </thead>

      <tbody>
        {data.map((r) => (
          <tr key={r.id}>
            <td>{r.id}</td>
            <td>{r.patient_id}</td>

            <td>
              <a
                href={`http://localhost:5000/uploads/${r.file_name}`}
                target="_blank"
              >
                View File
              </a>
            </td>

            <td>{r.created_at}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}