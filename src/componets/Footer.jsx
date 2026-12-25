
import React from "react";
import { Link } from "react-router-dom";
import { Download, Smartphone, ShieldCheck } from "lucide-react";

const Footer = () => {
  const APK_DOWNLOAD_URL =
    "https://drive.google.com/uc?export=download&id=1my6dHMB5omN3BYD2ReHVNAGHxE10qyKX";

  const handleDownload = () => {
    window.open(APK_DOWNLOAD_URL, "_blank");
  };

  return (
    <footer className="mt-auto border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 px-25  md:items-center">

          {/* Brand */}
          <div className="text-center md:text-left">
            <h2 className="text-xl font-extrabold tracking-tight text-gray-900">
              Degital
              <span className="text-indigo-600">Attendance</span>
            </h2>

            <p className="mt-2 text-sm text-gray-500 mb-10">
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
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-3 text-sm md:justify-end">
            <Link to="/" className="text-gray-500 hover:text-indigo-600">
              Home
            </Link>

            <a
              href="https://www.degitalattendance.online"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-indigo-600"
            >
              Business
            </a>

            <Link to="/privacy-policy" className="text-gray-500 hover:text-indigo-600">
              Privacy Policy
            </Link>

            <Link to="/terms-conditions" className="text-gray-500 hover:text-indigo-600">
              Terms & Conditions
            </Link>

            <Link to="/return-refund-policy" className="text-gray-500 hover:text-indigo-600">
              Return & Refund
            </Link>

            <Link to="/contact-information-policy" className="text-gray-500 hover:text-indigo-600">
              Contact
            </Link>
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-gray-100 pt-5 sm:flex-row">

          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} Degital Attendance. All rights reserved.
          </p>

          <div className="flex items-center gap-2 text-xs text-gray-400">
            <ShieldCheck size={15} className="text-green-600" />
            Secure Employee Attendance Platform
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
