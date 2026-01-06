import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState("");
  const [college, setCollege] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSave = async () => {
    const phone = localStorage.getItem("phone"); // OTP login se aaya
    if (!phone) return alert("Phone not found!");

    setLoading(true);
    try {
      await axios.post("http://localhost:5000/api/student/save-profile", {
        phone,
        fullName,
        address,
        college
      });
      setLoading(false);
      navigate("/payment"); // ✅ Next step: Payment page
    } catch (err) {
      setLoading(false);
      alert("Failed to save profile");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold text-indigo-600 mb-6">
          Complete Your Profile
        </h2>

        <input
          type="text"
          placeholder="Full Name"
          className="w-full p-2 mb-3 border rounded"
          onChange={(e) => setFullName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Address"
          className="w-full p-2 mb-3 border rounded"
          onChange={(e) => setAddress(e.target.value)}
        />
        <input
          type="text"
          placeholder="College Name"
          className="w-full p-2 mb-3 border rounded"
          onChange={(e) => setCollege(e.target.value)}
        />

        <button
          onClick={handleSave}
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-2 rounded-lg mt-2 disabled:opacity-50"
        >
          {loading ? "Saving..." : "Save & Continue to Payment"}
        </button>
      </div>
    </div>
  );
}
