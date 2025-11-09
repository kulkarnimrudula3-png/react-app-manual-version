import React, { useEffect, useState } from 'react';
import API from '../api';

export default function AdminDashboard({ token }) {
  const [equipment, setEquipment] = useState([]);
  const [requests, setRequests] = useState([]);
  const [newEq, setNewEq] = useState({ name: '', category: '', totalQty: 1 });

  const loadData = () => {
    API.get('/equipment').then(res => setEquipment(res.data));
    API.get('/requests/loggedInUser', { headers: { 'token': token } }).then(res => setRequests(res.data));
  };
  useEffect(() => { loadData(); }, []);

  const addEquipment = async () => {
    await API.post('/equipment', newEq, { headers: { 'token': token } });
    alert('Added!');
    loadData();
  };
  const approve = async (id) => {
    await API.post(`/requests/${id}/approve`, {}, { headers: { 'token': token } });
    loadData();
  };
  const markReturn = async (id) => {
    await API.post(`/requests/${id}/return`, {}, { headers: { 'token': token } });
    loadData();
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Admin Dashboard</h2>
      <h3>Add Equipment</h3>
      <input style={{ width: '96%', padding: '5px'}} placeholder="Name" onChange={e => setNewEq({ ...newEq, name: e.target.value })} />
      <input style={{ width: '96%', padding: '5px', marginTop: '10px'}} placeholder="Category" onChange={e => setNewEq({ ...newEq, category: e.target.value })} />
      <input style={{ width: '96%', padding: '5px', marginTop: '10px'}} placeholder="Total Qty" type="number" onChange={e => setNewEq({ ...newEq, totalQty: parseInt(e.target.value) })} />
      <button style={{ marginTop: '1em'}} onClick={addEquipment}>Add</button>

      <h3>Borrow Requests</h3>
      {requests.map(r => (
        <div key={r.id} style={{ border: '1px solid gray', margin: 5, padding: 10 }}>
          <b>{r.equipment.name}</b> - {r.status}
          {r.status === 'REQUESTED' && (
            <button onClick={() => approve(r.id)} style={{ marginLeft: 10 }}>Approve</button>
          )}
          {r.status === 'APPROVED' && (
            <button onClick={() => markReturn(r.id)} style={{ marginLeft: 10 }}>Mark Returned</button>
          )}
        </div>
      ))}
    </div>
  );
}
