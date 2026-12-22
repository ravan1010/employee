
import { useState } from "react";
import api from "../api";

const EmployeeBusinessLogin = () => {

  const [email, setEmail] = useState("");
  const [Department, setDepartment] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage("");

      const res = await api.post(
        "/auth/employee/join-business",
        {
          email,
          Department,
        },
        {
          withCredentials: true,
        }
      );

     if (res.data.success) {
      // Redirect after successful API response
      window.location.replace("/");
    } else {
      console.log(res.data)
    }

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-white p-6 sm:p-8 rounded-2xl shadow-sm border"
      >

        <h2 className="text-xl font-bold mb-2">
          Join Your Business
        </h2>

        <p className="text-sm text-gray-500 mb-5">
          Enter your registered business email and department.
        </p>

        {/* Business Email */}
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Business Email
        </label>

        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter business email"
          className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Department */}
        <label className="block text-sm font-medium text-gray-700 mt-4 mb-2">
          Department
        </label>

        <input
          type="text"
          required
          value={Department}
          onChange={(e) => setDepartment(e.target.value)}
          placeholder="Example: IT, HR, Sales"
          className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-3 mt-5 font-semibold disabled:opacity-50"
        >
          {loading ? "Connecting..." : "Join Business"}
        </button>

        {message && (
          <p className="text-sm mt-4 text-center text-gray-600">
            {message}
          </p>
        )}

      </form>
    </div>
  );
};

export default EmployeeBusinessLogin;
