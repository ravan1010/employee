
import React from "react";
import { Outlet } from "react-router-dom";
import Footer from "./Footer";

const Layout = () => {
  return (
    <div className="flex min-h-screen flex-col">

      {/* Page Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Common Footer */}
      <Footer />

    </div>
  );
};

export default Layout;
