import React, { useState, useRef, useEffect } from 'react';

const UploadModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [cameraOn, setCameraOn] = useState(false);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  /* ---------- GET GPS ---------- */
  const fetchLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation not supported');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude
        });
      },
      () => alert('Location permission denied')
    );
  };

  /* ---------- START CAMERA ---------- */
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false
      });

      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
      setCameraOn(true);
      fetchLocation();
    } catch {
      alert('Camera access denied');
    }
  };

  /* ---------- STOP CAMERA ---------- */
  const stopCamera = () => {
    streamRef.current?.getTracks().forEach(track => track.stop());
    setCameraOn(false);
  };

  /* ---------- CAPTURE PHOTO ---------- */
  const capturePhoto = () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d')?.drawImage(video, 0, 0);

    setPreviewUrl(canvas.toDataURL('image/png'));
    stopCamera();
  };

  /* ---------- SUBMIT AUDIT ---------- */
  const handleSubmit = () => {
    if (!previewUrl || !location) return;

    setSubmitting(true);

    const auditPayload = {
      image: previewUrl,
      latitude: location.lat,
      longitude: location.lng,
      timestamp: new Date().toISOString()
    };

    console.log('✅ Audit Submitted:', auditPayload);

    setTimeout(() => {
      alert('Audit submitted successfully!');
      setSubmitting(false);
      onClose();
    }, 1200);
  };

  useEffect(() => {
    return () => stopCamera();
  }, []);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl">

        {/* HEADER */}
        <div className="flex justify-between mb-6">
          <h2 className="text-xl font-black text-slate-900">Initiate Field Audit</h2>
          <button onClick={onClose}>✕</button>
        </div>

        {/* CAMERA */}
        {cameraOn && (
          <>
            <video ref={videoRef} autoPlay playsInline className="rounded-xl w-full" />
            <button onClick={capturePhoto} className="w-full mt-3 bg-green-600 text-white py-2 rounded-xl font-bold">
              Capture Photo
            </button>
          </>
        )}

        {/* PREVIEW */}
        {!cameraOn && previewUrl && (
          <img src={previewUrl} className="rounded-xl w-full h-48 object-cover" />
        )}

        {/* GPS DISPLAY */}
        {location && (
          <div className="text-xs text-slate-600 mt-2">
            📍 Lat: {location.lat.toFixed(5)} | Lng: {location.lng.toFixed(5)}
          </div>
        )}

        {/* ACTIONS */}
        {!cameraOn && !previewUrl && (
          <div className="space-y-3 mt-4">
            <button onClick={startCamera} className="w-full bg-[#1E3A8A] text-white py-3 rounded-xl font-bold">
              📸 Open Camera
            </button>

            <label className="block text-center border-2 border-dashed py-3 rounded-xl cursor-pointer">
              Upload from Device
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={(e) => {
                  if (e.target.files?.[0]) {
                    setPreviewUrl(URL.createObjectURL(e.target.files[0]));
                    fetchLocation();
                  }
                }}
              />
            </label>
          </div>
        )}

        {/* SUBMIT */}
        <button
          onClick={handleSubmit}
          disabled={!previewUrl || !location || submitting}
          className="w-full mt-4 bg-orange-600 disabled:bg-slate-300 text-white py-3 rounded-xl font-black"
        >
          {submitting ? 'Submitting...' : 'Verify & Submit Audit'}
        </button>

        <canvas ref={canvasRef} hidden />
      </div>
    </div>
  );
};

export default UploadModal;
