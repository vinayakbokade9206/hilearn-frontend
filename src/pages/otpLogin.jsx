import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function OtpLogin() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [showOtp, setShowOtp] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // 🔹 SEND OTP
  const sendOtp = async () => {
    if (phone.length !== 10) {
      alert("Enter valid 10 digit mobile number");
      return;
    }

    setLoading(true);
    try {
      await axios.post("http://localhost:5000/api/auth/send-otp", {
        phone: phone
      });
      setShowOtp(true);
      alert("OTP sent to your mobile number");
    } catch (err) {
      alert("Failed to send OTP");
    }
    setLoading(false);
  };

  // VERIFY OTP
  const verifyOtp = async () => {
    if (!otp) {
      alert("Please enter OTP");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/verify-otp",
        { phone, otp }
      );

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("phone", phone);

      if (res.data.role === "student") {
        navigate("/student");
      }
    } catch (err) {
      alert("Invalid OTP");
    }
  };

 
      return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-8">
        <h2 className="text-3xl font-bold text-center text-indigo-600">
          HiLearn Academy
        </h2>
        <p className="text-center text-gray-500 mt-1 mb-6">
          Login with Mobile OTP
        </p>

        {/* Mobile Number */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Mobile Number
          </label>
          <input
            type="tel"
            maxLength="10"
            placeholder="Enter 10 digit number"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        {/* OTP */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Enter OTP
          </label>
          <input
            type="text"
            maxLength="6"
            placeholder="6-digit OTP"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
            onChange={(e) => setOtp(e.target.value)}
          />
        </div>

        {/* Buttons Side by Side */}
        <div className="flex gap-3">
          <button
            onClick={sendOtp}
            disabled={loading}
            className="w-1/2 bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            {loading ? "Sending..." : "Send OTP"}
          </button>

          <button
            onClick={verifyOtp}
            className="w-1/2 bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition"
          >
            Verify & Login
          </button>
        </div>
      </div>
    </div>
  );
}
