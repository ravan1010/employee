
import React from "react";
import { Link } from "react-router-dom";
import { Download, Smartphone } from "lucide-react";

const Footer = () => {

  const APK_DOWNLOAD_URL =
    "https://drive.google.com/uc?export=download&id=1inVGbD_iaeM_Y2wFQv6YoBcxB5au41Nk";

  const handleDownload = () => {
    window.open(APK_DOWNLOAD_URL, "_blank");
  };

  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">



          {/* Brand */}
          <div className="text-center md:text-left">
            <h2 className="text-xl font-bold text-gray-900">
              Degital<span className="text-indigo-600">Attendance</span>
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Smart Employee Attendance Management.
            </p>

            <button
              onClick={handleDownload}
              className="inline-flex items-center gap-3 mt-5 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 active:scale-95"
            >
              <Download size={20} />
              Download Android App
            </button>

          </div>

          {/* Policy Links */}
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-3 text-sm">

            <Link
              to="/"
              className="text-gray-500 transition hover:text-indigo-600"
            >
              Home
            </Link>

            <Link
              to="https://www.degitalattendance.online"
              className="text-gray-500 transition hover:text-indigo-600"
            >
              Business
            </Link>

            <Link
              to="/privacy-policy"
              className="text-gray-500 transition hover:text-indigo-600"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms-conditions"
              className="text-gray-500 transition hover:text-indigo-600"
            >
              Terms & Conditions
            </Link>

            <Link
              to="/return-refund-policy"
              className="text-gray-500 transition hover:text-indigo-600"
            >
              Return & Refund
            </Link>

            <Link
              to="/contact-information-policy"
              className="text-gray-500 transition hover:text-indigo-600"
            >
              Contact Information
            </Link>

          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 border-t border-gray-100 pt-5 text-center">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} Degital Attendance.
            All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
