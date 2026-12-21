
import React from "react";
import { Link } from "react-router-dom";
import { Download, Smartphone, ShieldCheck } from "lucide-react";

const Footer = () => {
  const APK_DOWNLOAD_URL =
    "https://drive.google.com/uc?export=download&id=1inVGbD_iaeM_Y2wFQv6YoBcxB5au41Nk";

  return (
    <footer className="mt-auto border-t border-gray-200 bg-white lg:px-100 md:px-10">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:items-center">

          {/* Brand */}
          <div className="text-center md:text-left">
            <h2 className="text-xl font-extrabold tracking-tight text-gray-900">
              Degital
              <span className="text-indigo-600">Attendance</span>
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Smart Employee Attendance Management.
            </p>
          </div>

          {/* Download App */}
          <div className="flex justify-center">
            <a
              href={APK_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 active:scale-95"
            >
              <Download size={18} />
              Download Android App
            </a>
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
