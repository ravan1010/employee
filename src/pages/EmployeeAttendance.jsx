
import { useState, useEffect, useRef, useCallback } from "react";
import { Html5Qrcode } from "html5-qrcode";
import api from "../api";

import useAttendanceStatus from "../hooks/useAttendanceStatus";
import useCheckIn from "../hooks/useCheckIn";
import useCheckOut from "../hooks/useCheckOut";
import useEmployeeSelfie from "../hooks/useEmployeeSelfie";

import EmployeeNavbar from "../componets/EmployeeNavbar";

const EmployeeAttendance = () => {
  const {
    attendance,
    checkedIn,
    loading: statusLoading,
    fetchStatus,
  } = useAttendanceStatus();

  const { checkIn, loading: checkInLoading } = useCheckIn();
  const { checkOut, loading: checkOutLoading } = useCheckOut();

  const {
    videoRef,
    cameraOpen,
    selfie,
    openCamera,
    captureSelfie,
    closeCamera,
    retakeSelfie,
    clearSelfie,
  } = useEmployeeSelfie();

  const [scannerOpen, setScannerOpen] = useState(false);
  const [action, setAction] = useState(null);
  const [pendingQR, setPendingQR] = useState(null);
  const [employeeLocation, setEmployeeLocation] = useState(null);

  const [processing, setProcessing] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info");

  const scannerRef = useRef(null);
  const processingRef = useRef(false);
  const actionRef = useRef(null);

  // GET EMPLOYEE LIVE LOCATION
  const getEmployeeLocation = () => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error("Location is not supported"));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        () => {
          reject(
            new Error("Please enable your location permission")
          );
        },
        {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 0,
        }
      );
    });
  };

  // CLOSE QR SCANNER
  const stopScanner = useCallback(async () => {
    const scanner = scannerRef.current;

    if (!scanner) return;

    try {
      if (scanner.isScanning) {
        await scanner.stop();
      }
    } catch (error) {
      console.log("Scanner stop:", error);
    }

    try {
      scanner.clear();
    } catch (error) {
      console.log("Scanner clear:", error);
    }

    scannerRef.current = null;
  }, []);

  // VERIFY QR + LOCATION
  const handleScan = useCallback(async (qrCode) => {
    if (processingRef.current) return;

    processingRef.current = true;
    setProcessing(true);
    setMessage("Checking your location...");
    setMessageType("info");

    try {
      await stopScanner();
      setScannerOpen(false);

      // 1. Get current GPS
      const location = await getEmployeeLocation();

      // 2. Backend verification
      const response = await api.post(
        "/api/employee/attendance/verify",
        {
          qrCode,
          lat: location.lat,
          lng: location.lng,
        },
        { withCredentials: true }
      );

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      // 3. Store verified QR and location temporarily
      setPendingQR(qrCode);
      setEmployeeLocation(location);

      setMessage(
        `Location verified (${response.data.distance} metres). Please capture your selfie.`
      );

      setMessageType("success");

      // 4. Open selfie camera
      await openCamera();

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        error.message ||
        "Attendance verification failed"
      );

      setMessageType("error");

    } finally {
      processingRef.current = false;
      setProcessing(false);
    }
  }, [openCamera, stopScanner]);

  // OPEN QR SCANNER
  useEffect(() => {
    if (!scannerOpen) return;

    let cancelled = false;
    let scanner = null;

    const startScanner = async () => {
      try {
        scanner = new Html5Qrcode("attendance-reader");

        scannerRef.current = scanner;

        await scanner.start(
          { facingMode: "environment" },
          {
            fps: 10,
            qrbox: (width, height) => {
              const size = Math.min(width, height, 250);

              return {
                width: size,
                height: size,
              };
            },
          },
          async (decodedText) => {
            if (cancelled || processingRef.current) return;

            await handleScan(decodedText);
          },
          () => {}
        );

        if (cancelled) {
          await stopScanner();
        }

      } catch (error) {
        console.error("QR camera error:", error);

        if (!cancelled) {
          setMessage(
            "Unable to open QR camera. Please allow camera permission."
          );
          setMessageType("error");
          setScannerOpen(false);
        }
      }
    };

    startScanner();

    return () => {
      cancelled = true;

      const currentScanner = scannerRef.current;

      if (currentScanner?.isScanning) {
        currentScanner.stop()
          .then(() => currentScanner.clear())
          .catch(() => {});
      }
    };
  }, [scannerOpen, handleScan, stopScanner]);

  // OPEN CHECK IN OR CHECK OUT
  const openAttendanceScanner = (type) => {
    actionRef.current = type;
    setAction(type);

    setMessage("");
    setPendingQR(null);
    setEmployeeLocation(null);
    clearSelfie();

    setScannerOpen(true);
  };

  // CONFIRM ATTENDANCE
  const confirmAttendance = async () => {
    if (!pendingQR || !employeeLocation || !selfie) {
      setMessage("Please scan QR and capture your selfie");
      setMessageType("error");
      return;
    }

    if (processingRef.current) return;

    processingRef.current = true;
    setProcessing(true);

    try {
      const result =
        actionRef.current === "checkout"
          ? await checkOut(pendingQR, employeeLocation)
          : await checkIn(pendingQR, employeeLocation);

      setMessage(result.message);

      if (!result.success) {
        setMessageType("error");
        return;
      }

      setMessageType("success");

      // Close camera and clear temporary data
      closeCamera();
      clearSelfie();

      setPendingQR(null);
      setEmployeeLocation(null);
      setAction(null);
      actionRef.current = null;

      // Refresh attendance status
      await fetchStatus();

    } catch (Error) {
      setMessage("Attendance confirmation failed");
      setMessageType("error");
      console.log(Error)

    } finally {
      processingRef.current = false;
      setProcessing(false);
    }
  };

  // CANCEL PROCESS
  const cancelProcess = async () => {
    await stopScanner();

    closeCamera();
    clearSelfie();

    setScannerOpen(false);
    setPendingQR(null);
    setEmployeeLocation(null);
    setAction(null);
    actionRef.current = null;

    setMessage("");
    setProcessing(false);
    processingRef.current = false;
  };

  // LOADING
  if (statusLoading) {
    return (
      <>
        <EmployeeNavbar />

        <main className="min-h-screen bg-gray-50 px-4 py-10 md:ml-60 lg:ml-64">
          <div className="flex justify-center pt-20">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600" />
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <EmployeeNavbar />

      <main className="min-h-screen bg-gray-50 px-4 py-6 pb-28 sm:px-6 md:ml-60 md:pb-8 lg:ml-64 lg:px-8">

        <div className="mx-auto max-w-3xl">

          {/* HEADER */}
          <div className="mb-6">
            <p className="text-sm font-medium text-blue-600">
              EMPLOYEE PORTAL
            </p>

            <h1 className="mt-1 text-2xl font-bold text-gray-900 sm:text-3xl">
              Attendance
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Scan your business QR code to mark attendance.
            </p>
          </div>

          {/* ATTENDANCE STATUS */}
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">

            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm text-gray-500">
                  Current Status
                </p>

                <h2 className="mt-1 text-xl font-bold text-gray-900">
                  {checkedIn ? "Checked In" : "Not Checked In"}
                </h2>
              </div>

              <div
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  checkedIn
                    ? "bg-green-100 text-green-700"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {checkedIn ? "Active" : "Not Active"}
              </div>
            </div>

            {attendance?.checkIn && (
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">

                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-xs text-gray-500">
                    Check In Time
                  </p>

                  <p className="mt-1 font-semibold text-gray-800">
                    {new Date(attendance.checkIn).toLocaleTimeString()}
                  </p>
                </div>

                {attendance.checkOut && (
                  <div className="rounded-xl bg-gray-50 p-4">
                    <p className="text-xs text-gray-500">
                      Check Out Time
                    </p>

                    <p className="mt-1 font-semibold text-gray-800">
                      {new Date(attendance.checkOut).toLocaleTimeString()}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* CHECK IN / CHECK OUT BUTTON */}
            <button
              disabled={processing || checkInLoading || checkOutLoading}
              onClick={() =>
                openAttendanceScanner(
                  checkedIn ? "checkout" : "checkin"
                )
              }
              className={`mt-6 w-full rounded-xl px-5 py-4 text-base font-bold text-white transition disabled:cursor-not-allowed disabled:opacity-50 ${
                checkedIn
                  ? "bg-orange-500 hover:bg-orange-600"
                  : "bg-green-600 hover:bg-green-700"
              }`}
            >
              {checkedIn
                ? "Scan QR to Check Out"
                : "Scan QR to Check In"}
            </button>

            {/* REFRESH STATUS */}
            <button
              onClick={fetchStatus}
              className="mt-3 w-full rounded-xl border border-gray-200 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
            >
              Refresh Attendance
            </button>

          </div>

          {/* MESSAGE */}
          {message && (
            <div
              className={`mt-4 rounded-xl border p-4 text-sm ${
                messageType === "success"
                  ? "border-green-200 bg-green-50 text-green-700"
                  : messageType === "error"
                    ? "border-red-200 bg-red-50 text-red-700"
                    : "border-blue-200 bg-blue-50 text-blue-700"
              }`}
            >
              {message}
            </div>
          )}

          {/* QR SCANNER */}
          {scannerOpen && (
            <div className="mt-5 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">

              <h3 className="mb-3 font-bold text-gray-900">
                Scan Business QR Code
              </h3>

              <div
                id="attendance-reader"
                className="mx-auto w-full max-w-sm overflow-hidden rounded-xl"
              />

              <button
                onClick={cancelProcess}
                className="mt-4 w-full rounded-xl bg-gray-100 py-3 font-semibold text-gray-700"
              >
                Cancel Scanner
              </button>

            </div>
          )}

          {/* SELFIE CAMERA / PREVIEW */}
          {cameraOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4">

              <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl">

                <h2 className="mb-1 text-xl font-bold text-gray-900">
                  Employee Selfie
                </h2>

                <p className="mb-4 text-sm text-gray-500">
                  Capture your photo before confirming attendance.
                </p>

                {!selfie ? (
                  <>
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      className="aspect-[3/4] w-full rounded-xl bg-black object-cover"
                    />

                    <button
                      onClick={captureSelfie}
                      className="mt-4 w-full rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
                    >
                      Capture Selfie
                    </button>
                  </>
                ) : (
                  <>
                    <img
                      src={selfie}
                      alt="Temporary employee selfie"
                      className="aspect-[3/4] w-full rounded-xl object-cover"
                    />

                    <button
                      onClick={retakeSelfie}
                      disabled={processing}
                      className="mt-3 w-full rounded-xl bg-gray-100 py-3 font-semibold text-gray-700"
                    >
                      Retake Selfie
                    </button>

                    <button
                      onClick={confirmAttendance}
                      disabled={processing}
                      className="mt-3 w-full rounded-xl bg-green-600 py-3 font-bold text-white disabled:opacity-50"
                    >
                      {processing
                        ? "Processing..."
                        : action === "checkout"
                          ? "Confirm Check Out"
                          : "Confirm Check In"}
                    </button>
                  </>
                )}

                <button
                  onClick={cancelProcess}
                  disabled={processing}
                  className="mt-3 w-full rounded-xl border border-gray-200 py-3 font-semibold text-gray-600"
                >
                  Cancel
                </button>

              </div>
            </div>
          )}

        </div>
      </main>
    </>
  );
};

export default EmployeeAttendance;
