import { useEffect, useState } from "react";
import api from "../api";
import EmployeeNavbar from "../componets/EmployeeNavbar";
import EmployeeLeaveBusiness from "../hooks/EmployeeLeaveBusiness";
import useEmployeeLogout from "../hooks/useEmployeeLogout";

const EmployeeDashboard = () => {
  const [employee, setEmployee] = useState(null);
  const [fetching, setFetching] = useState(true);

  const { logout, loading } = useEmployeeLogout();

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const res = await api.get("/auth/profile", {
          withCredentials: true,
        });

        setEmployee(res.data.employee);
        console.log(res.data)
      } catch (error) {
        console.error(
          error.response?.data?.message || "Failed to fetch employee"
        );
      } finally {
        setFetching(false);
      }
    };

    fetchEmployee();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <EmployeeNavbar />

      <main className="px-4 py-6 pb-28 md:ml-60 md:px-8 md:py-10 md:pb-10 lg:ml-64">
        <div className="mx-auto max-w-4xl">

          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              My Profile
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Manage your employee information and account.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

            {/* Profile Header */}
            <div className="bg-blue-600 px-5 py-7 sm:px-8">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white text-2xl font-bold text-blue-600">
                  {employee?.email?.charAt(0)?.toUpperCase() || "E"}
                </div>

                <div className="min-w-0">
                  <h2 className="text-xl font-bold text-white sm:text-2xl">
                    Employee Profile
                  </h2>
                  <p className="mt-1 text-sm text-blue-100">
                    Employee Account
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-5 p-5 sm:p-8">

              {/* Employee Email */}
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Employee Email
                </label>

                <div className="mt-2 flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 p-4">
                  <span>✉️</span>

                  <p className="min-w-0 break-all text-sm font-medium text-gray-800 sm:text-base">
                    {fetching
                      ? "Loading email..."
                      : employee?.email || "Email not available"}
                  </p>
                </div>
              </div>

              {/* Admin Business Name */}
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Business Name
                </label>

                <div className="mt-2 flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 p-4">
                  <span>🏢</span>

                  <p className="min-w-0 break-words text-sm font-medium text-gray-800 sm:text-base">
                    {fetching
                      ? "Loading business..."
                      : employee?.BusinessName || "Business not available"}
                  </p>
                </div>
              </div>

              {/* Leave / Business */}
              <div className="min-w-0">
                <EmployeeLeaveBusiness />
              </div>

              {/* Logout */}
              <div className="border-t border-gray-100 pt-5">
                <button
                  onClick={logout}
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 font-semibold text-white transition hover:bg-red-700 disabled:opacity-50 sm:w-auto sm:min-w-40"
                >
                  {loading ? "Logging out..." : "↪ Logout"}
                </button>
              </div>

            </div>
          </div>

          <p className="mt-6 text-center text-xs text-gray-400">
            Employee Attendance Platform
          </p>

        </div>
      </main>
    </div>
  );
};

export default EmployeeDashboard;