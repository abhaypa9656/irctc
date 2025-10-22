import React, { useState, useEffect } from 'react';
import Header from './Header';
import TrainSearch from './TrainSearch';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Pnr from './Pnr';
import Locate from './Locate';
import Tickets from './Tickets';
import Login from './Login';
import Register from './Register';

function App() {
  const handleLogout = () => {
    localStorage.removeItem("token"); // remove JWT
    localStorage.removeItem("email"); // remove email
    alert("Logged out successfully!");
    window.location.href = "/login"; // redirect to login page
  };

  const [isloggedIn, setIsLoggedIn] = useState(true);

  const isUserLoggedIn = () => {
    const email = localStorage.getItem("email");
    return email !== null && email !== "";
  };

  useEffect(() => {
    setIsLoggedIn(isUserLoggedIn());
  }, [isloggedIn]);

  return (
    <Router>
      <Header isloggedIn={isloggedIn} setIsLoggedIn={setIsLoggedIn} />

      <Routes>
        <Route path="/" element={<TrainSearch />} />
        <Route path="/Pnr" element={<Pnr />} />
        <Route path="/Locate" element={<Locate />} />
        <Route path="/Tickets" element={<Tickets />} />
        <Route path="/Login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="/Register" element={<Register />} />
      </Routes>
    </Router>
  );
}

export default App;
