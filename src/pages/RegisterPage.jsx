import React, { useState } from 'react';
import API from '../api';

export default function RegisterPage() {
  const [user, setUser] = useState({ name: '', email: '', password: '', role: 'STUDENT' });
  const register = async (e) => {
    e.preventDefault();
    await API.post('/auth/register', user);
    alert('Registered successfully!');
  };
  return (
   <div style={{ margin: '20px',
    width: '100%%'}}>
      <h2 style={{textAlign: 'center'}}>Register</h2>
      <form onSubmit={register}>
        <input style={{width: '96%', padding: '5px',  }} placeholder="Name" onChange={e => setUser({ ...user, name: e.target.value })} /><br/>
        <input style={{width: '96%', padding: '5px', marginTop: '10px' }} placeholder="Email" onChange={e => setUser({ ...user, email: e.target.value })} /><br/>
        <input style={{width: '96%', padding: '5px', marginTop: '10px' }} placeholder="Password" type="password" onChange={e => setUser({ ...user, password: e.target.value })} /><br/>
        <select style={{width: '97%', padding: '5px', marginTop: '10px' }} onChange={e => setUser({ ...user, role: e.target.value })}>
          <option value="STUDENT">STUDENT</option>
          <option value="STAFF">STAFF</option>
          <option value="ADMIN">ADMIN</option>
        </select><br/>
        <button style={{ marginTop: '1em'}} type="submit">Register</button>
      </form>
    </div>
  );
}
