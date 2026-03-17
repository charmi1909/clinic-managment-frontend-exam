import { useEffect, useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";
import "./doctor.css";

export default function Doctor() {
  const [queue, setQueue] = useState([]);
  const [page, setPage] = useState("queue");

  const [appointmentId, setAppointmentId] = useState("");
  const [medicines, setMedicines] = useState([{ name: "", dosage: "", frequency: "" }]);
  const [notes, setNotes] = useState("");

  const [diagnosis, setDiagnosis] = useState("");
  const [remarks, setRemarks] = useState("");

  const navigate = useNavigate();

  const fetchQueue = async () => {
    try {
      const res = await API.get("/doctor/queue");
      setQueue(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchQueue();
  }, []);

  const handleMedicineChange = (index, field, value) => {
    const updated = [...medicines];
    updated[index][field] = value;
    setMedicines(updated);
  };

  const addMedicineField = () => {
    setMedicines([...medicines, { name: "", dosage: "", frequency: "" }]);
  };

  const removeMedicineField = (index) => {
    const updated = medicines.filter((_, i) => i !== index);
    setMedicines(updated);
  };

  const addPrescription = async () => {
  if (!appointmentId) {
    alert("Appointment ID is required");
    return;
  }

  const medsArray = medicines
    .filter(m => m.name.trim() !== "")
    .map(m => ({
      name: m.name.trim(),
      dosage: m.dosage.trim() || "1 tablet",
      duration: m.frequency.trim() || "2 times a day"
    }));

  if (medsArray.length === 0) {
    alert("At least one medicine name is required");
    return;
  }

  try {
    await API.post(`/prescriptions/${appointmentId}`, {
      medicines: medsArray,
      notes: notes.trim() || "No notes"
    });

    alert("Prescription saved");
    setMedicines([{ name: "", dosage: "", frequency: "" }]);
    setNotes("");
    setAppointmentId("");
    setPage("queue");
  } catch (err) {
    console.log(err.response?.data);
    alert(err.response?.data?.error || "Error");
  }
};

  const addReport = async () => {
    try {
      await API.post(`/reports/${appointmentId}`, {
        diagnosis,
        remarks
      });

      alert("Report added");
      setDiagnosis("");
      setRemarks("");
      setAppointmentId("");
      setPage("queue");
    } catch (err) {
      console.log(err.response?.data);
      alert(err.response?.data?.error || "Error");
    }
  };

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="container">
      <div className="navbar">
        <h2>Clinic Queue</h2>
        <div>
          <button onClick={() => setPage("queue")}>Today's Queue</button>
          <button onClick={logout}>Logout</button>
        </div>
      </div>

      <div className="content">
        {page === "queue" && (
          <>
            <h2>Today's Queue</h2>
            <table>
              <thead>
                <tr>
                  <th>Token</th>
                  <th>Patient</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {queue.map(q => (
                  <tr key={q.id}>
                    <td>{q.tokenNumber}</td>
                    <td>{q.patientName}</td>
                    <td>{q.status}</td>
                    <td>
                      <button onClick={() => { setAppointmentId(q.appointmentId); setPage("prescription"); }}>
                        Add Medicine
                      </button>
                      <button onClick={() => { setAppointmentId(q.appointmentId); setPage("report"); }}>
                        Add Report
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}

        {page === "prescription" && (
          <div className="card">
            <h3>Add Prescription</h3>
            <p>Appointment ID: {appointmentId}</p>

            {medicines.map((med, index) => (
              <div key={index} className="medicine-row">
                <input
                  placeholder="Medicine Name"
                  value={med.name}
                  onChange={e => handleMedicineChange(index, "name", e.target.value)}
                />
                <input
                  placeholder="Dosage"
                  value={med.dosage}
                  onChange={e => handleMedicineChange(index, "dosage", e.target.value)}
                />
                <input
                  placeholder="Frequency"
                  value={med.frequency}
                  onChange={e => handleMedicineChange(index, "frequency", e.target.value)}
                />
                {index > 0 && (
                  <button onClick={() => removeMedicineField(index)}>Remove</button>
                )}
              </div>
            ))}

            <button onClick={addMedicineField}>Add Another Medicine</button>

            <input
              placeholder="Notes"
              value={notes}
              onChange={e => setNotes(e.target.value)}
            />

            <button onClick={addPrescription}>Save</button>
          </div>
        )}

        {page === "report" && (
          <div className="card">
            <h3>Add Report</h3>
            <p>Appointment ID: {appointmentId}</p>
            <input
              placeholder="Diagnosis"
              value={diagnosis}
              onChange={e => setDiagnosis(e.target.value)}
            />
            <input
              placeholder="Remarks"
              value={remarks}
              onChange={e => setRemarks(e.target.value)}
            />
            <button onClick={addReport}>Save</button>
          </div>
        )}
      </div>
    </div>
  );
}