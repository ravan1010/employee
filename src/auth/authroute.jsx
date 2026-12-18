
import { Navigate, Outlet } from "react-router-dom";
import useAdminAuth from "./authmiddleware.jsx";
import EmployeeLeaveBusiness from "../hooks/EmployeeLeaveBusiness.jsx";

const Protected = () => {
  const {
    admin,
    checking,
    error,
    BusinessmailnotFound
  } = useAdminAuth();

if (checking) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="text-center">
        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600" />

        <h2 className="mt-5 text-lg font-semibold text-gray-800">
          Checking Authentication
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Please wait while we verify your admin account...
        </p>
      </div>
    </div>
  );
}

if (error) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm sm:p-8">

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-3xl">
          ⚠️
        </div>

        <h3 className="mt-5 text-xl font-bold text-gray-900">
          Authentication Failed
        </h3>

        <p className="mt-3 text-sm leading-6 text-gray-500">
          Unable to verify your admin authentication.
        </p>

        <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </div>

        <button
          onClick={() => window.location.reload()}
          className="mt-6 w-full rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 active:scale-[0.98]"
        >
          Try Again
        </button>

      </div>
    </div>
  );
}

if (BusinessmailnotFound) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-8">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-5 text-center shadow-sm sm:p-8">

        {/* Warning Icon */}
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-3xl">
          ⚠️
        </div>

        {/* Heading */}
        <h2 className="mt-4 text-xl font-bold text-gray-800">
          Business Email Not Found
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          We couldn't find your business email. Please contact your business administrator.
        </p>

        {/* Error */}

        {/* Employee Leave Business */}
        <div className="mt-5 w-full min-w-0">
          <EmployeeLeaveBusiness />
        </div>

        {/* Retry */}
        <button
          onClick={() => window.location.reload()}
          className="mt-6 w-full rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 active:scale-[0.98]"
        >
          Try Again
        </button>

      </div>
    </div>
  );
}

if (!admin) {
  return <Navigate to="/login" replace />;
}

  return <Outlet />;
};

export default Protected;
