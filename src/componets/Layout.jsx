import React from "react";
import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import EmployeeNavbar from "./EmployeeNavbar";

const Layout = ({ admin, refreshAuth }) => {
  return (
    <div className="min-h-screen flex flex-col">

      <EmployeeNavbar
        admin={admin}
        refreshAuth={refreshAuth}
      />

      <div className="flex-1">
        <Outlet />
      </div>

      <Footer />

    </div>
  );
};

export default Layout;