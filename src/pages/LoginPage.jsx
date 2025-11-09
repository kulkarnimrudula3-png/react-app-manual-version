import React, { useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';

export default function LoginPage({ setToken, setRole }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await API.post('/auth/login', form);
    if (res.data.token) {
      localStorage.setItem('token', res.data.token || '');
      localStorage.setItem('role', res.data.role || '');
      console.log('role', res.data.role || '');
      setToken(res.data.token);
      setRole(res.data.role);
      navigate('/');
    } else alert('Invalid login');
  };
  return (
    <div style={{ margin: '20px',
    width: '100%%'}}>
      <h2 style={{textAlign: 'center'}}>Login</h2>
      <form onSubmit={handleSubmit}>
        <input style={{ width: '96%', padding: '5px'}} placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })} /><br/>
        <input style={{ width: '96%', padding: '5px', marginTop: '10px'}} placeholder="Password" type="password" onChange={e => setForm({ ...form, password: e.target.value })} /><br/>
        <button type="submit" style={{ marginTop: '1em'}}>Login</button>
      </form>
    </div>
  );
}
