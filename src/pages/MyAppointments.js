import { useEffect, useState } from "react";
import API from "../api";

export default function MyAppointments() {
  const [data, setData] = useState([]);

  useEffect(() => {
    API.get("/appointments/my").then(res => setData(res.data));
  }, []);

  return (
    <div className="card">
      <h3>My Appointments</h3>

      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Time</th>
            <th>Status</th>
            <th>Token</th>
          </tr>
        </thead>

        <tbody>
          {data.map(a => (
            <tr key={a.id}>
              <td>{a.appointmentDate}</td>
              <td>{a.timeSlot}</td>
              <td>{a.status}</td>
              <td>{a.queueEntry?.tokenNumber}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}