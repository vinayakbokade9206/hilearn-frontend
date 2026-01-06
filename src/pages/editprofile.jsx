import { useState } from "react";
import axios from "axios";

export default function EditProfile() {
  const phone = localStorage.getItem("phone");

  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState("");
  const [college, setCollege] = useState("");

  const [newPhone, setNewPhone] = useState("");

  // UPDATE PROFILE
  const saveProfile = async () => {
    try {
      await axios.put("http://localhost:5000/api/student/update-profile", {
        phone,
        fullName,
        address,
        college
      });
      alert("Profile updated successfully");
    } catch (err) {
      alert("Failed to update profile");
    }
  };

  // UPDATE CONTACT
  const saveContact = async () => {
    try {
      await axios.put("http://localhost:5000/api/student/update-contact", {
        oldPhone: phone,
        newPhone
      });

      localStorage.setItem("phone", newPhone);
      alert("Contact updated successfully");
    } catch (err) {
      alert("Failed to update contact");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow">

        <h2 className="text-2xl font-bold text-indigo-600 mb-6">
          Edit Profile
        </h2>

        {/* PROFILE DETAILS */}
        <h3 className="font-semibold mb-2">Profile Details</h3>

        <input
          className="w-full p-2 mb-3 border rounded"
          placeholder="Full Name"
          onChange={(e) => setFullName(e.target.value)}
        />
        <input
          className="w-full p-2 mb-3 border rounded"
          placeholder="College"
          onChange={(e) => setCollege(e.target.value)}
        />
        <input
          className="w-full p-2 mb-4 border rounded"
          placeholder="Address"
          onChange={(e) => setAddress(e.target.value)}
        />

        <button
          onClick={saveProfile}
          className="w-full bg-indigo-600 text-white py-2 rounded mb-6"
        >
          Save Profile
        </button>

        {/* CONTACT DETAILS */}
        <h3 className="font-semibold mb-2">Update Contact</h3>

        <input
          className="w-full p-2 mb-3 border rounded"
          placeholder="New Phone Number"
          onChange={(e) => setNewPhone(e.target.value)}
        />

        <button
          onClick={saveContact}
          className="w-full bg-green-600 text-white py-2 rounded"
        >
          Update Contact
        </button>
      </div>
    </div>
  );
}
