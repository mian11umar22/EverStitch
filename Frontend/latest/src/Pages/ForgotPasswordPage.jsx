import { useState } from 'react';
import ForgotPasswordModal from '../components/ForgotPasswordModal';
import OtpVerificationModal from '../components/OtpVerificationModal';
import { useLocation, useNavigate } from "react-router-dom";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [showOtpModal, setShowOtpModal] = useState(false);
  const navigate = useNavigate();

  const handleEmailSubmit = (submittedEmail) => {
    setEmail(submittedEmail);
    setShowOtpModal(true);
    // yaha sa otp emails par send kara ga ham
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-500 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-6">
          Reset Your Password
        </h2>

        <button
          onClick={() => setShowOtpModal(false)}
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#ff9906] hover:bg-[#e88a05]  focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#ff9906]"
        >
          Forgot Password?
        </button>

        {/* Forgot Password Modal */}
        <ForgotPasswordModal
          isOpen={!showOtpModal}
          onClose={() => navigate("/login")}
          onSubmit={handleEmailSubmit}
        />

        {/* OTP Verification Modal */}
        {showOtpModal && (
          <OtpVerificationModal
            email={email}
            onClose={() => setShowOtpModal(false)}
            onVerified={() => {
              navigate("/reset-password", { state: { email } });
            }}
          />
        )}
      </div>
    </div>
  );
}