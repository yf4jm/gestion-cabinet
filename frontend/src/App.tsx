import { BrowserRouter as Router, Routes, Route } from "react-router";
import SignIn from "./pages/AuthPages/SignIn";
import SignUp from "./pages/AuthPages/SignUp";
import PatientDashboard from "./pages/dashboard/PatientDashboard";
export default function App() {
  return (
    <>
      <Router>
        
        <Routes>
          
          {/* Auth Layout */}
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          {/* Dashboard Layout */}
          <Route path="/dashboard" element={<PatientDashboard/>} />
          {/* Fallback Route */}
        </Routes>
      </Router>
    </>
  );
}
