import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div style={{ display: "flex", gap: "20px", padding: "10px", background: "#eee" }}>
      <button onClick={() => navigate("/")}>Home</button>
      <button onClick={logout}>Logout</button>
    </div>
  );
}