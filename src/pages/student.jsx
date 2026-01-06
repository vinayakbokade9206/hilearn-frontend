import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Student() {
  const [step, setStep] = useState(1);
  const [course, setCourse] = useState("");
  const [batch, setBatch] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const courses = [
    "Data Analytics & BI",
    "Data Science & AI/ML",
    "Digital Marketing with AI"
  ];

  const batches = [
    "Morning (9 AM)",
    "Afternoon (2 PM)",
    "Evening (7 PM)"
  ];

  // 🔹 SAVE COURSE & BATCH (STEP 2 LOGIC)
  const confirmAndProceed = async () => {
    try {
      setLoading(true);

      await axios.post("http://localhost:5000/api/student/save-course", {
        phone: localStorage.getItem("phone"), // phone OTP login se aayega
        course,
        batch
      });

      setLoading(false);
      navigate("/profile"); // 👉 STEP 2: Profile page
    } catch (err) {
      setLoading(false);
      alert("Failed to save course");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <div className="bg-white p-5 rounded-xl shadow mb-6">
        <h1 className="text-2xl font-bold text-indigo-600">
          Student Dashboard
        </h1>
        <p className="text-gray-500">
          Complete your course selection
        </p>
      </div>

      {/* Step Card */}
      <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow">
        {/* Step Indicator */}
        <div className="flex justify-between mb-6">
          <Step label="Course" active={step >= 1} />
          <Step label="Batch" active={step >= 2} />
          <Step label="Confirm" active={step === 3} />
        </div>

        {/* STEP 1: Course */}
        {step === 1 && (
          <>
            <h2 className="text-lg font-semibold mb-4">
              Select Your Course
            </h2>

            <div className="space-y-3">
              {courses.map((c) => (
                <div
                  key={c}
                  onClick={() => setCourse(c)}
                  className={`p-3 border rounded-lg cursor-pointer ${
                    course === c
                      ? "border-indigo-600 bg-indigo-50"
                      : "hover:bg-gray-50"
                  }`}
                >
                  {c}
                </div>
              ))}
            </div>

            <button
              disabled={!course}
              onClick={() => setStep(2)}
              className="mt-5 w-full bg-indigo-600 text-white py-2 rounded-lg disabled:opacity-50"
            >
              Continue
            </button>
          </>
        )}

        {/* STEP 2: Batch */}
        {step === 2 && (
          <>
            <h2 className="text-lg font-semibold mb-4">
              Select Batch
            </h2>

            <div className="space-y-3">
              {batches.map((b) => (
                <div
                  key={b}
                  onClick={() => setBatch(b)}
                  className={`p-3 border rounded-lg cursor-pointer ${
                    batch === b
                      ? "border-green-600 bg-green-50"
                      : "hover:bg-gray-50"
                  }`}
                >
                  {b}
                </div>
              ))}
            </div>

            <div className="flex gap-3 mt-5">
              <button
                onClick={() => setStep(1)}
                className="w-1/2 border border-gray-300 py-2 rounded-lg"
              >
                Back
              </button>

              <button
                disabled={!batch}
                onClick={() => setStep(3)}
                className="w-1/2 bg-green-600 text-white py-2 rounded-lg disabled:opacity-50"
              >
                Continue
              </button>
            </div>
          </>
        )}

        {/* STEP 3: Confirm */}
        {step === 3 && (
          <>
            <h2 className="text-lg font-semibold mb-4">
              Confirm Details
            </h2>

            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <p>
                <b>Course:</b> {course}
              </p>
              <p>
                <b>Batch:</b> {batch}
              </p>
            </div>

            <div className="flex gap-3 mt-5">
              <button
                onClick={() => setStep(2)}
                className="w-1/2 border border-gray-300 py-2 rounded-lg"
              >
                Back
              </button>

              <button
                onClick={confirmAndProceed}
                disabled={loading}
                className="w-1/2 bg-indigo-600 text-white py-2 rounded-lg disabled:opacity-50"
              >
                {loading ? "Saving..." : "Confirm & Proceed"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* Step Component */
function Step({ label, active }) {
  return (
    <div className="flex flex-col items-center text-sm">
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center mb-1 ${
          active ? "bg-indigo-600 text-white" : "bg-gray-300"
        }`}
      >
        ✓
      </div>
      <span className={active ? "text-indigo-600" : "text-gray-400"}>
        {label}
      </span>
    </div>
  );
}
