import React, { useEffect, useState } from 'react';
import API from '../api';

export default function EquipmentList({ token }) {
  const [items, setItems] = useState([]);
  useEffect(() => { API.get('/equipment').then(res => setItems(res.data)); }, []);
  return (
    <div style={{ padding: 20 }}>
      <h2>Available Equipment</h2>
      {items.map(eq => (
        <div key={eq.id} style={{ border: '1px solid gray', margin: 5, padding: 10 }}>
          <b>{eq.name}</b> ({eq.category}) - Available: {eq.availableQty}
        </div>
      ))}
    </div>
  );
}
