
import { useEffect, useState } from "react";
import api from "../api.js";

const useAdminAuth = () => {
  const [employee, setemployee] = useState(null);
  const [BusinessmailnotFound, setBusinessmailnotFound] = useState(null);
  const [admin, setAdmin] = useState(null);
  const [checking, setChecking] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    const checkAdmin = async () => {
      try {
        setChecking(true);

        const res = await api.get(
          "/auth/employee/middleware",
          { withCredentials: true }
        );

        if (!active) return;

        setAdmin(res.data.admin || null);
        setemployee(res.data.employee || null);
        setError(null);


      } catch (error) {
        if (!active) return;

        const status = error.response?.status;
        const data = error.response?.data;

        setAdmin(null);
        setemployee(null);

        console.log(data)
   
        
        if (status === 401 && data?.authenticatedRequired) {
          window.location.replace("/login");
          return;
        }  
       
        if (status === 403 && data?.BusinessmailRequired) {
          window.location.replace("/business-mail");
          return;
        }

        if (status === 403 && data?.BusinessmailnotFound) {
          setBusinessmailnotFound(true)
          return
        }

        // Server/network error
        setError(
          data?.message || error.message || "Authentication failed"
        );

      } finally {
        if (active) {
          setChecking(false);
        }
      }
    };

    checkAdmin();

    return () => {
      active = false;
    };
  }, []);

  return {
    admin,
    employee,
    checking,
    error,
    BusinessmailnotFound,
  };
};

export default useAdminAuth;
