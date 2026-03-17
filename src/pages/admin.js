import { useEffect, useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";
import "./admin.css";

export default function AdminDashboard() {
  const [clinic, setClinic] = useState({});
  const [users, setUsers] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("doctor");
  const [phone, setPhone] = useState("");

  const navigate = useNavigate();

  const fetchData = async () => {
    const clinicRes = await API.get("/admin/clinic");
    const usersRes = await API.get("/admin/users");

    setClinic(clinicRes.data);
    setUsers(usersRes.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const createUser = async () => {
  if (!name || !email || !password || !role) {
    alert("Fill all required fields");
    return;
  }

  try {
    await API.post("/admin/users", {
      name: name.trim(),
      email: email.trim(),
      password: password.trim(),
      role,
      phone: phone.trim()
    });

    alert("User created");

    setName("");
    setEmail("");
    setPassword("");
    setRole("doctor");
    setPhone("");

    fetchData();

  } catch (err) {
    const msg = err.response?.data?.error || "Error creating user";
    alert(msg);
  }
};

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="container">

      <div className="navbar">
        <h2>Clinic Management</h2>
        <button onClick={handleLogout}>Logout</button>
      </div>

      <div className="content">

        <h1>Admin Dashboard</h1>

        <div className="stats">
          <div className="card">
            <h4>Clinic</h4>
            <p>{clinic.name}</p>
            <span>{clinic.code}</span>
          </div>

          <div className="card">
            <h4>Users</h4>
            <p>{clinic.userCount}</p>
          </div>

          <div className="card">
            <h4>Appointments</h4>
            <p>{clinic.appointmentCount}</p>
          </div>

          <div className="card">
            <h4>Queue</h4>
            <p>{clinic.queueCount}</p>
          </div>
        </div>

        <div className="grid">

          <div className="form-card">
            <h3>Create User</h3>

            <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
            <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
            <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />

            <select value={role} onChange={e => setRole(e.target.value)}>
              <option value="doctor">Doctor</option>
              <option value="receptionist">Receptionist</option>
              <option value="patient">Patient</option>
            </select>

            <input placeholder="Phone" value={phone} onChange={e => setPhone(e.target.value)} />

            <button onClick={createUser}>Create</button>
          </div>

          <div className="table-card">
            <h3>Users</h3>

            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Phone</th>
                </tr>
              </thead>

              <tbody>
                {users.map(u => (
                  <tr key={u.id}>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td>{u.role}</td>
                    <td>{u.phone}</td>
                  </tr>
                ))}
              </tbody>
            </table>

          </div>

        </div>

      </div>
    </div>
  );
}