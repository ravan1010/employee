import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

//
import Protected from "./auth/authroute.jsx";

import Login from "./pages/Log.jsx";
import Verify from "./pages/varify.jsx"
import EmployeeDashboard from "./pages/dashboard.jsx";
import EmployeeBusinessLogin from "./pages/businessJoin.jsx";
import EmployeeAttendance from "./pages/EmployeeAttendance.jsx";


function App() {
  return (
    <Router>
      <Routes>

        <Route path="/login" element={<Login />} />
        <Route path="/employee-auth-success" element={<Verify />} />
        <Route path="/business-mail" element={<EmployeeBusinessLogin />} />
        <Route element={<Protected />}>
          <Route path='/' element={<EmployeeAttendance />} />
          <Route path="/dashboard" element={<EmployeeDashboard />} />
        </Route>







        {/* =====================================================
            404
        ===================================================== */}

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </Router>
  );
}

export default App;

