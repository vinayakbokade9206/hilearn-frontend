import { useNavigate } from "react-router-dom";

export default function Payment() {

  const navigate = useNavigate();
  const handlePayment = () => {
    alert("Payment Successful 🎉"); // Future: integrate Razorpay
    navigate("/student-profile");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md text-center">
        <h2 className="text-2xl font-bold mb-4 text-indigo-600">
          Course Payment
        </h2>
        <p className="mb-4 text-gray-600">Amount: ₹4999</p>
        <button
          onClick={handlePayment}
          className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
        >
          Pay Now
        </button>
      </div>
    </div>
  );
}
