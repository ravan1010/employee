import { useState, useEffect, useCallback } from "react";
import api from "../api";

const useAttendanceStatus = () => {
  const [attendance, setAttendance] = useState(null);
  const [checkedIn, setCheckedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchStatus = useCallback(async () => {
    try {
      const res = await api.get(
        "/api/employee/attendance/status",
        { withCredentials: true }
      );

      setAttendance(res.data.attendance);
      setCheckedIn(res.data.checkedIn);

    } catch (error) {
      console.error(
        error.response?.data?.message || error.message
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStatus();
  }, [fetchStatus]);

  return {
    attendance,
    checkedIn,
    loading,
    fetchStatus,
  };
};

export default useAttendanceStatus;