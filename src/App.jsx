import { BrowserRouter, Routes, Route } from "react-router-dom";

import Student from "./pages/student";
import Profile from "./pages/profile";
import Payment from "./pages/payment";
import EditProfile from "./pages/editprofile";
import StudentProfile from "./pages/StudentProfile";
import OtpLogin from "./pages/otpLogin";




function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<OtpLogin/>} />
        <Route path="/student" element={<Student/>} />
        <Route path="/profile" element={<Profile/>} />
        <Route path="/payment" element={<Payment/>} />
        <Route path="/student-profile" element={<StudentProfile/>} />
        <Route path="/edit-profile" element={<EditProfile/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
