import { useState, useEffect } from "react";
import { MdEmail } from "react-icons/md";
import { toast } from "react-hot-toast";

export default function OtpVerificationModal({ email, onClose, onVerified }) {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [countdown, setCountdown] = useState(585); // 9 min 45 sec
  const [canResend, setCanResend] = useState(false);
  const [verifying, setVerifying] = useState(false);

  const handleOtpChange = (index, value) => {
    if (!/^\d?$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 3) {
      document.getElementById(`otp-${index + 1}`).focus();
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    const fullOtp = otp.join("");

    if (fullOtp.length !== 4) {
      toast.error("Enter full 4-digit code.");
      return;
    }

    setVerifying(true);
    try {
      const res = await fetch("http://localhost:5000/api/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp: fullOtp }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success("OTP verified successfully!");
        onVerified(); // callback to proceed (e.g., show reset form)
      } else {
        toast.error(data.message || "Invalid OTP");
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong while verifying.");
    } finally {
      setVerifying(false);
    }
  };

  const handleResendOtp = async () => {
    try {
      const res = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success(`New code sent to ${email}`);
        setCountdown(585);
        setCanResend(false);
      } else {
        toast.error(data.message || "Failed to resend OTP.");
      }
    } catch (err) {
      toast.error("Error resending OTP.");
    }
  };

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [countdown]);

  const formatTime = () => {
    const min = String(Math.floor(countdown / 60)).padStart(2, "0");
    const sec = String(countdown % 60).padStart(2, "0");
    return `${min}:${sec}`;
  };

  return (
    <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-50">
      <div className="bg-white w-[400px] rounded-lg px-6 py-8 shadow-lg relative overflow-hidden">
        <div className="absolute w-16 h-16 bg-gray-100 rounded-full top-0 right-0 -mt-8 -mr-8" />
        <div className="absolute w-16 h-16 bg-gray-100 rounded-full bottom-0 left-0 -mb-8 -ml-8" />

        {/* Icon */}
        <div className="flex justify-center mb-3">
          <div className="bg-[#0A2C48] rounded-full p-3">
            <MdEmail className="text-white text-2xl" />
          </div>
        </div>

        {/* Heading and email */}
        <div className="text-center">
          <h2 className="text-lg font-semibold text-[#0A2C48] mb-1">
            Verify Your Email
          </h2>
          <p className="text-sm text-gray-600">
            We’ve sent a verification code to <br />
            <span className="font-medium">{email}</span>
          </p>
        </div>

        {/* OTP input */}
        <form onSubmit={handleVerify}>
          <p className="text-center text-sm text-gray-700 font-medium mt-5 mb-2">
            Enter 4-digit verification code
          </p>
          <div className="flex justify-center gap-2 mb-3">
            {otp.map((digit, index) => (
              <input
                key={index}
                id={`otp-${index}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpChange(index, e.target.value)}
                className="w-12 h-12 border border-gray-300 rounded-md text-center text-xl focus:outline-none focus:ring-2 focus:ring-[#ff9900]"
              />
            ))}
          </div>

          {/* Countdown */}
          <div className="text-center text-sm mb-4">
            <span className="text-[#ff9900] font-medium">
              Code expires in {formatTime()}
            </span>
          </div>

          {/* Verify Button */}
          <button
            type="submit"
            disabled={verifying}
            className="w-full py-2 bg-[#ff9900] hover:bg-[#e88a05] text-white rounded-md font-semibold shadow-md transition"
          >
            {verifying ? "Verifying..." : "Verify Code"}
          </button>
        </form>

        {/* Resend Option */}
        <div className="text-center text-xs text-gray-500 mt-4">
          Didn’t receive the code?
          {canResend ? (
            <button
              className="text-blue-600 font-medium ml-1 underline"
              onClick={handleResendOtp}
            >
              Resend Code
            </button>
          ) : (
            <span className="text-gray-800 font-medium ml-1">
              Resend available in {formatTime()}
            </span>
          )}
        </div>

        {/* Close Button */}
        <button
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
          onClick={onClose}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
