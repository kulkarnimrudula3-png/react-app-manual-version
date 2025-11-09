import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

function Navbar({ token, setToken, role }) {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;
  const logout = () => {
    setToken('');
    localStorage.clear();
    navigate('/');
  };
  return (
    <nav style={{ padding: '10px', background: '#33333347', color: '#fff', fontSize: 'bold' }}>
      {/* <Link to="/" style={{ color: '#fff', marginRight: 10 }}>Home</Link> */}
      {token ? (
        <>
          {role === 'ADMIN' && <Link to="/admin" style={{ color: currentPath ==='/admin'? '#16aeab' : '#fff', marginRight: 10 }}>Add Equipments</Link>}
          <Link to="/" style={{ color: currentPath ==='/'? '#16aeab' : '#fff', marginRight: 10 }}>Available Equipments</Link>
          <Link to="/requests" style={{ color: currentPath ==='/requests'? '#16aeab' : '#fff', marginRight: 10 }}>My Requests</Link>

          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <>
          <Link to="/login" style={{ color: 'white', marginRight: 10 }}>Login</Link>
          <Link to="/register" style={{ color: 'white' }}>Register</Link>
        </>
      )}
    </nav>
  );
}
export default Navbar;
