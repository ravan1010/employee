
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api.js";

const useEmployeeLogout = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const logout = async () => {
    try {
      setLoading(true);

      await api.post(
        "/auth/employee/logout",
        {},
        { withCredentials: true }
      );

      navigate("/login", { replace: true });

    } catch (error) {
      console.error(
        "Logout failed:",
        error.response?.data || error.message
      );
    } finally {
      setLoading(false);
    }
  };

  return { logout, loading };
};

export default useEmployeeLogout;
