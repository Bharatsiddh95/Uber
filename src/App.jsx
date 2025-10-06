import React from "react";
import "./index.css";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import UserLogin from "./pages/authUser/UserLogin.jsx";
import UserSignup from "./pages/authUser/UserSignup.jsx";
import CaptainLogin from "./pages/authCaptain/CaptainLogin.jsx";
import CaptainSignup from "./pages/authCaptain/CaptainSignup.jsx";
function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<UserLogin />} />
        <Route path="/signup" element={<UserSignup />} />
        <Route path="/captain-login" element={<CaptainLogin />} />
        <Route path="/captain-signup" element={<CaptainSignup />} />
      </Routes>
    </>
  );
}

export default App;
