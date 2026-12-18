import { useState } from "react";
import api from "../api";

const useCheckOut = () => {
  const [loading, setLoading] = useState(false);

  const checkOut = async (qrCode, location) => {
    try {
      setLoading(true);

      const res = await api.post(
        "/api/employee/attendance/check-out",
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
          error.response?.data?.message || "Check-out failed",
      };
    } finally {
      setLoading(false);
    }
  };

  return { checkOut, loading };
};

export default useCheckOut;