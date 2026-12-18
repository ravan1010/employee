
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api.js";

const EmployeeLeaveBusiness = () => {

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLeave = async () => {

    const confirmLeave = window.confirm(
      "Are you sure you want to leave this business?"
    );

    if (!confirmLeave) return;

    try {
      setLoading(true);

      const res = await api.post(
        "/auth/employee/leave-business",
        {},
        { withCredentials: true }
      );

      alert(res.data.message);

      navigate("/business-mail");

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to leave business"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleLeave}
      disabled={loading}
      className="bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-lg font-medium disabled:opacity-50"
    >
      {loading ? "Leaving..." : "Leave"}
    </button>
  );
};

export default EmployeeLeaveBusiness;
