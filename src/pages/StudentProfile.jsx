import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function StudentProfile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const phone = localStorage.getItem("phone");

  useEffect(() => {
    const fetchProfile = async () => {
      const res = await axios.get(
        `http://localhost:5000/api/student/profile/${phone}`
      );
      setUser(res.data);
    };
    fetchProfile();
  }, [phone]);

  if (!user) {
    return <div className="p-10 text-center">Loading profile...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-lg p-8">

        {/* HEADER + BUTTON */}
        <div className="flex justify-between items-center mb-8 border-b pb-4">
          <h1 className="text-3xl font-bold text-indigo-600">
            Student Profile
          </h1>

          {/* 🔥 THIS BUTTON WILL 100% SHOW */}
          <button
            onClick={() => navigate("/edit-profile")}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg text-sm font-medium"
          >
            ✏️ Edit Profile
          </button>
        </div>

        {/* PROFILE DETAILS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ProfileItem label="Full Name" value={user.fullName} />
          <ProfileItem label="Phone" value={user.phone} />
          <ProfileItem label="Course" value={user.course} />
          <ProfileItem label="Batch" value={user.batch} />
          <ProfileItem label="College" value={user.college} />
          <ProfileItem label="Address" value={user.address} />
        </div>

        {/* UPDATE CONTACT BUTTON */}
        <div className="mt-8">
          <button
            onClick={() => navigate("/edit-profile")}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-medium"
          >
            📞 Update Contact Details
          </button>
        </div>
      </div>
    </div>
  );
}

function ProfileItem({ label, value }) {
  return (
    <div className="bg-gray-50 p-4 rounded-lg border">
      <p className="text-sm text-gray-500 mb-1">{label}</p>
      <p className="text-lg font-semibold text-gray-800">
        {value || "-"}
      </p>
    </div>
  );
}
