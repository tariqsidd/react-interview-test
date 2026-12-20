import { useEffect, useState } from 'react';
import { fetchUsers } from './api';

// Har card kitni baar render hua (id -> count). Ek checkbox click karo aur dekho kitne cards ka number barhta hai.
const renderCounts = {};

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);

  useEffect(() => {
    fetchUsers().then(setUsers);
  }, []);

  const toggleUser = (user) => {
    if (selectedIds.includes(user.id)) {
      setSelectedIds(selectedIds.filter((id) => id !== user.id));
    } else {
      setSelectedIds([...selectedIds, user.id]);
    }
  };

  const renderCard = (user, index) => {
    renderCounts[user.id] = (renderCounts[user.id] || 0) + 1;
    const isSelected = selectedIds.includes(user.id);

    return (
      <div
        key={index}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: 12,
          marginBottom: 8,
          background: isSelected ? '#e8f0fe' : '#fff',
          border: '1px solid #ddd',
          borderRadius: 8,
        }}
      >
        <input type="checkbox" checked={isSelected} onChange={() => toggleUser(user)} />
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 600 }}>
            #{index + 1} {user.name}
          </div>
          <div style={{ fontSize: 13, color: '#555' }}>
            {user.contact} · {user.role}
          </div>
        </div>
        <div style={{ fontWeight: 600 }}>
          {new Intl.NumberFormat('en-PK', { style: 'currency', currency: 'PKR' }).format(user.salary)}
        </div>
        <span style={{ fontSize: 11, color: '#c00', minWidth: 70, textAlign: 'right' }}>
          renders: {renderCounts[user.id]}
        </span>
      </div>
    );
  };

  const printSelected = () => {
    console.log('Selected user ids:', selectedIds);
  };

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: 16 }}>
      <h2>Users ({users.length})</h2>

      {users.length === 0 && <p>Loading...</p>}

      {users.map(renderCard)}

      <button
        onClick={printSelected}
        style={{
          position: 'fixed',
          right: 24,
          bottom: 24,
          padding: '14px 22px',
          borderRadius: 999,
          border: 'none',
          background: '#1a73e8',
          color: '#fff',
          fontSize: 15,
          boxShadow: '0 4px 12px rgba(0,0,0,.25)',
          cursor: 'pointer',
        }}
      >
        Print selected
      </button>
    </div>
  );
}
