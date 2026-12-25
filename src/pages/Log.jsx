
import { useEffect, useState } from "react";
import { FcGoogle, FcLeft } from "react-icons/fc";
import { Link, useSearchParams } from "react-router-dom";

function Login() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [error, setTOError] = useState("");

  useEffect(() => {
    const errorCode = searchParams.get("error");

    const errorMessages = {
      employee_not_found:
        "Employee account not found. Please contact your admin.",

      login_blocked:
        "Login blocked. Please try again after 24 hours.",

      already_logged_in:
        "You are already logged in on another device.",

      invalid_session:
        "Invalid session. Please login again.",
    };

    if (errorCode) {
      setTOError(
        errorMessages[errorCode] ||
        "Something went wrong. Please try again."
      );

      // Clear URL parameters without removing the error message
      setSearchParams({}, { replace: true });
    }
  }, []);

  const handleGoogleLogin = () => {
    window.location.href =
      `${import.meta.env.VITE_API_URL}/auth/google/employee`;
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">

      <div className="bg-white p-8 rounded-2xl shadow-md text-center w-80">

        <Link to="/" className="flex text-left text-black mb-6">
          <FcLeft size={25} />
        </Link>

        <h2 className="font-semibold text-gray-800">
          LOGIN
        </h2>

        <h2 className="text-4xl font-semibold border-b border-gray-800 mb-3 text-gray-800">
          Login
        </h2>

        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4 text-sm">
            {error}
          </div>
        )}

        <button
          onClick={handleGoogleLogin}
          className="w-full flex items-center border border-gray-300 justify-center gap-2 bg-white hover:bg-gray-200 text-gray-800 py-2 px-4 rounded-lg transition duration-200"
        >
          <FcGoogle size={25} />
          Continue with Google
        </button>

      </div>
    </div>
  );
}

export default Login;
