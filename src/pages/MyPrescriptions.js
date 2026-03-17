import { useEffect, useState } from "react";
import API from "../api";
import "./patient.css"; 

export default function MyPrescriptions() {
  const [data, setData] = useState([]);

  useEffect(() => {
    API.get("/prescriptions/my")
      .then((res) => setData(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="content">
      <h2>My Prescriptions</h2>

      {data.length === 0 && (
        <div className="card">
          <p>No prescriptions found.</p>
        </div>
      )}

      {data.map((p) => (
        <div key={p.id} className="prescription-card">
          <div>
            <h4>{p.medicineName || "Medicine Name"}</h4>
            <p>Notes: {p.notes || "No notes"}</p>
          </div>
          <div className="prescription-details">
            <span>Dosage: {p.dosage || "-"}</span>
            <span>Frequency: {p.frequency || "-"}</span>
          </div>
        </div>
      ))}
    </div>
  );
}