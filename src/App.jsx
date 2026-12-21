import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

//
import Protected from "./auth/authroute.jsx";

import Login from "./pages/Log.jsx";
import Verify from "./pages/varify.jsx"
import EmployeeDashboard from "./pages/dashboard.jsx";
import EmployeeBusinessLogin from "./pages/businessJoin.jsx";
import EmployeeAttendance from "./pages/EmployeeAttendance.jsx";
import PrivacyPolicy from "./footer/PrivacyPolicy.jsx";
import TermsConditions from "./footer/TermsConditions.jsx";
import ReturnRefundPolicy from "./footer/Return_and_Refund_Policy.jsx";
import ContactInformationPolicy from "./footer/ContactInformationPolicy.jsx";
import Layout from "./componets/Layout.jsx";


function App(admin, refreshAuth) {
  return (
    <Router>
      <Routes>

          <Route path="/login" element={<Login />} />
          <Route path="/employee-auth-success" element={<Verify />} />
          <Route path="/business-mail" element={<EmployeeBusinessLogin />} />

          <Route element={<Protected />}>
<Route
  element={
    <Layout
      admin={admin}
      refreshAuth={refreshAuth}
    />
  }
>
            <Route path='/' element={<EmployeeAttendance />} />
            <Route path="/dashboard" element={<EmployeeDashboard />} />
          </Route>

          </Route>

          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-conditions" element={<TermsConditions />} />
          <Route path="/return-refund-policy" element={<ReturnRefundPolicy />} />
          <Route path="/contact-information-policy" element={<ContactInformationPolicy />} />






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

