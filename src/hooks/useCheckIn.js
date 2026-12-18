import { useState } from "react";
import api from "../api";

const useCheckIn = () => {
  const [loading, setLoading] = useState(false);

  const checkIn = async (qrCode, location) => {
    try {
      setLoading(true);

      const res = await api.post(
        "/api/employee/attendance/check-in",
        {
          qrCode,
          lat: location.lat,
          lng: location.lng,
        },
        { withCredentials: true }
      );

      return {
        success: true,
        message: res.data.message,
      };

    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message || "Check-in failed",
      };
    } finally {
      setLoading(false);
    }
  };

  return { checkIn, loading };
};

export default useCheckIn;