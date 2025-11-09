import React, { useState, useEffect } from 'react';
import API from '../api';

export default function RequestPage({ token }) {
  const [equipment, setEquipment] = useState([]);
  const [myRequests, setMyRequests] = useState([]);
  const [selected, setSelected] = useState('');
  useEffect(() => {
    API.get('/equipment').then(res => setEquipment(res.data));
    if (token) API.get('/requests/loggedInUser', { headers: { 'token': token } }).then(res => setMyRequests(res.data));
  }, [token]);
   console.log(token);
  const createRequest = async () => {
    await API.post('/requests', { equipmentId: selected }, { headers: { 'token': token } });
    alert('Request sent!');
  };
  return (
    <div style={{ padding: 20 }}>
      <h2>Request Equipment</h2>
      <select style={{ width: '96%' ,padding: '5px'}} onChange={e => setSelected(e.target.value)}>
        <option>Select Equipment</option>
        {equipment.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
      </select>
      <button style={{ marginTop: '1em'}} onClick={createRequest}>Request</button>
      <h3>My Requests</h3>
      <ul>{myRequests.map(r => <li key={r.id}>{r.equipment.name} - {r.status}</li>)}</ul>
    </div>
  );
}
