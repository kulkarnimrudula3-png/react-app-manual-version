import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import EquipmentList from './pages/EquipmentList';
import RequestPage from './pages/RequestPage';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [role, setRole] = useState(localStorage.getItem('role') || '');
  return (
    <Router>
      <Navbar token={token} setToken={setToken} role={role} />
      <Routes>
        <Route path="/" element={<EquipmentList token={token} />} />
        <Route path="/login" element={<LoginPage setToken={setToken} setRole={setRole} />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/requests" element={<RequestPage token={token} />} />
        <Route path="/admin" element={<AdminDashboard token={token} />} />
      </Routes>
    </Router>
  );
}
export default App;
