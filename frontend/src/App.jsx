
import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Chatbot from "./pages/Chatbot";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import JobScanner from "./pages/JobScanner";
import ClientAnalyzer from "./pages/ClientAnalyzer";
import Pricing from "./pages/Pricing";
import Proposal from "./pages/Proposal";

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/chatbot" element={<Chatbot />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/job-scanner" element={<JobScanner />} />
        <Route path="/client-analyzer" element={<ClientAnalyzer />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/proposal" element={<Proposal />} />
      </Routes>

      <Footer />
    </>
  );
}
