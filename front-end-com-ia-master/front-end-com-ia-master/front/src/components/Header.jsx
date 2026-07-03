import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaRobot } from 'react-icons/fa';

export default function Header() {
  const navigate = useNavigate();
  return (
    <header style={{ height: '60px', backgroundColor: '#FFF', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 20px', borderBottom: '1px solid #E4E4E7', zIndex: 10 }}>
      <h2 style={{ color: '#4F46E5', margin: 0, fontSize: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}><FaRobot /> MentorIA</h2>
      <button onClick={() => navigate('/login')} style={{ backgroundColor: '#EF4444', color: '#FFF', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>Sair</button>
    </header>
  );
}