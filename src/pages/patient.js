import { useState } from "react";
import Book from "./BookAppointment";
import Appointments from "./MyAppointments";
import Prescriptions from "./MyPrescriptions";
import Reports from "./MyReports";
import { useNavigate } from "react-router-dom";
import "./patient.css";

export default function PatientDashboard() {
  const [page, setPage] = useState("dashboard");
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="container">

      <div className="navbar">
        <h2>Clinic</h2>

        <div className="nav-links">
          <button onClick={() => setPage("dashboard")}>Dashboard</button>
          <button onClick={() => setPage("book")}>Book</button>
          <button onClick={() => setPage("appointments")}>Appointments</button>
          <button onClick={() => setPage("prescriptions")}>Prescriptions</button>
          <button onClick={() => setPage("reports")}>Reports</button>
          <button onClick={logout}>Logout</button>
        </div>
      </div>

      <div className="content">

        {page === "dashboard" && (
          <div className="card">
            <h2>Welcome</h2>
            <p>Manage appointments, prescriptions and reports</p>

            <div className="quick">
              <button onClick={() => setPage("book")}>Book Appointment</button>
              <button onClick={() => setPage("appointments")}>My Appointments</button>
              <button onClick={() => setPage("prescriptions")}>My Prescriptions</button>
              <button onClick={() => setPage("reports")}>My Reports</button>
            </div>
          </div>
        )}

        {page === "book" && <Book />}
        {page === "appointments" && <Appointments />}
        {page === "prescriptions" && <Prescriptions />}
        {page === "reports" && <Reports />}

      </div>
    </div>
  );
}