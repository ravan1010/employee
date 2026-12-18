import { useRef, useState } from "react";

const useEmployeeSelfie = () => {
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const [cameraOpen, setCameraOpen] = useState(false);
  const [selfie, setSelfie] = useState(null);

  const openCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "user",
        },
        audio: false,
      });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      setCameraOpen(true);

    } catch (Error) {
      throw new Error("Please allow camera permission");
    }
  };

  const captureSelfie = () => {
    const video = videoRef.current;

    if (!video || !video.videoWidth) return;

    const canvas = document.createElement("canvas");

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const context = canvas.getContext("2d");

    context.drawImage(video, 0, 0);

    const image = canvas.toDataURL("image/jpeg", 0.8);

    setSelfie(image);
    closeCamera();
  };

  const closeCamera = () => {
    streamRef.current?.getTracks().forEach((track) => {
      track.stop();
    });

    streamRef.current = null;
    setCameraOpen(false);
  };

  const retakeSelfie = async () => {
    setSelfie(null);
    await openCamera();
  };

  const clearSelfie = () => {
    setSelfie(null);
  };

  return {
    videoRef,
    cameraOpen,
    selfie,
    openCamera,
    captureSelfie,
    closeCamera,
    retakeSelfie,
    clearSelfie,
  };
};

export default useEmployeeSelfie;