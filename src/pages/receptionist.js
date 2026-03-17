import { useEffect, useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";
import "./receptionist.css";

export default function Receptionist() {
  const [queue, setQueue] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().slice(0, 10));
  const navigate = useNavigate();

  const fetchQueue = async () => {
    try {
      const res = await API.get(`/queue?date=${selectedDate}`);
      setQueue(res.data || []);
    } catch (err) {
      console.log(err);
      alert("Error fetching queue");
    }
  };

  useEffect(() => {
    fetchQueue();
  }, [selectedDate]);

  const updateStatus = async (id, newStatus) => {
    try {
      await API.patch(`/queue/${id}`, { status: newStatus });
      setQueue(prev =>
        prev.map(q => (q.id === id ? { ...q, status: newStatus } : q))
      );
    } catch (err) {
      console.log(err);
      alert("Error updating status");
    }
  };

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="container">
      <div className="dashboard-header">
        <h2>Receptionist Dashboard</h2>
        <button onClick={logout}>Logout</button>
      </div>

      <div className="date-picker">
        <label>Select Date: </label>
        <input type="date" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} />
        <button onClick={fetchQueue}>Get Queue</button>
      </div>

      <table className="queue-table">
        <thead>
          <tr>
            <th>Patient ID</th>
            <th>Patient Name</th>
            <th>Token</th>
            <th>Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {queue.length === 0 ? (
            <tr>
              <td colSpan="6" style={{ textAlign: "center" }}>No queue available</td>
            </tr>
          ) : queue.map(q => (
            <tr key={q.id}>
              <td>{q.appointmentId}</td>
              <td>{q.appointment?.patient?.name || "-"}</td>
              <td>{q.tokenNumber}</td>
              <td>{q.queueDate}</td>
              <td>{q.status}</td>
              <td>{q.status}</td>
<td>
  {(() => {
    const status = q.status.replace("_", "-"); 
    if (status === "waiting") return (
      <>
        <button onClick={() => updateStatus(q.id, "in_progress")}>Start</button>
        <button onClick={() => updateStatus(q.id, "skipped")}>Skip</button>
      </>
    );
    if (status === "in-progress") return (
      <button onClick={() => updateStatus(q.id, "done")}>Complete</button>
    );
    if (status === "skipped") return (
      <button onClick={() => updateStatus(q.id, "in-progress")}>Retry</button>
    );
    if (status === "done") return <span>✅ Done</span>;
  })()}
</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}