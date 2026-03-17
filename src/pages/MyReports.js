import { useEffect, useState } from "react";
import API from "../api";

export default function MyReports() {
  const [data, setData] = useState([]);

  useEffect(() => {
    API.get("/reports/my").then(res => setData(res.data));
  }, []);

  return (
    <div className="card">
      <h3>My Reports</h3>

      {data.map(r => (
        <div key={r.id} className="item">
          <p>Diagnosis: {r.diagnosis}</p>
          <p>{r.remarks}</p>
        </div>
      ))}
    </div>
  );
}