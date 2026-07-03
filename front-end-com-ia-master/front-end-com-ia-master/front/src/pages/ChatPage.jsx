import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Chat from '../components/Chat.jsx';

const ChatPage = () => {
  const navigate = useNavigate();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', width: '100vw', backgroundColor: '#FAFAFA', fontFamily: 'sans-serif' }}>
      <Header />
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <Sidebar />
        <main style={{ flex: 1, padding: '30px', boxSizing: 'border-box', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div style={{ marginBottom: '20px' }}>
            <h3 style={{ fontSize: '26px', color: '#18181B', margin: 0 }}>Falar com a IA 🤖</h3>
            <p style={{ color: '#71717A', margin: '4px 0 0 0', fontSize: '14px' }}>Tire suas dúvidas técnicas em tempo real com o MentorIA.</p>
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <Chat />
          </div>
        </main>
      </div>
    </div>
  );
};

// 🌟 ESTA LINHA CORRIGE O ERRO DO SEU CONSOLE:
export default ChatPage;