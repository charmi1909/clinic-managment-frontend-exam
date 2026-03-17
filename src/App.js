import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/login";
import Admin from "./pages/admin";
import Doctor from "./pages/doctor";
import Patient from "./pages/patient";
import Receptionist from "./pages/receptionist";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<Admin/>}></Route>
        <Route path="/doctor" element={<Doctor/>}></Route>
        <Route path="/patient" element={<Patient/>}></Route>
        <Route path="/reception" element={<Receptionist/>}></Route>
        

      </Routes>
    </BrowserRouter>
  );
}

export default App;