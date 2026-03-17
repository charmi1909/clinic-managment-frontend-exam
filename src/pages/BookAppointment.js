import { useState } from "react";
import API from "../api";

export default function BookAppointment() {
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");

  const book = async () => {
  if (!date || !timeSlot) {
    alert("Select date and time");
    return;
  }

  const today = new Date().toISOString().split("T")[0];

  if (date < today) {
    alert("Select today or future date");
    return;
  }

  try {
    await API.post("/appointments", {
      appointmentDate: date,
      timeSlot: timeSlot.trim()
    });

    alert("Appointment booked");

    setDate("");
    setTimeSlot("");

  } catch (err) {
    console.log(err.response);
    alert(err.response?.data?.error || "Booking failed");
  }
};

  return (
    <div className="card">
      <h3>Book Appointment</h3>

      <input type="date" value={date} onChange={e => setDate(e.target.value)} />
      <input placeholder="10:00-10:15" value={timeSlot} onChange={e => setTimeSlot(e.target.value)} />

      <button onClick={book}>Book</button>
    </div>
  );
}