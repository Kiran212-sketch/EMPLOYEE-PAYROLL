import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";


import SlateLogin from "./pages/SlateLogin";
import Dashboard from "./pages/Dashboard";
import Building from "./pages/Building";
import Profile from "./pages/Profile";
import Sso from "./pages/Sso";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<SlateLogin />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/build" element={<Building />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/sso" element={<Sso />} />
      </Routes>
    </Router>
  );
}

export default App;
