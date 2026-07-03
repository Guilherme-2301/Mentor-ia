import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { FaHome, FaRobot, FaUser, FaBook } from 'react-icons/fa';

const Layout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const estiloBotaoMenu = (path) => {
    const ativo = location.pathname === path;
    return {
      padding: '10px',
      borderRadius: '6px',
      cursor: 'pointer',
      backgroundColor: ativo ? '#EEF2FF' : 'transparent',
      color: ativo ? '#4F46E5' : '#71717A',
      fontWeight: ativo ? 'bold' : 'normal',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      border: 'none',
      width: '100%',
      textAlign: 'left',
      fontSize: '14px',
      fontFamily: 'sans-serif'
    };
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', width: '100vw', backgroundColor: '#FAFAFA', fontFamily: 'sans-serif', position: 'fixed', top: 0, left: 0 }}>
      
      {/* HEADER FIXO - NUNCA MUDA */}
      <header style={{ height: '60px', backgroundColor: '#FFF', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 20px', borderBottom: '1px solid #E4E4E7', zIndex: 10 }}>
        <h2 style={{ color: '#4F46E5', margin: 0, fontSize: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}><FaRobot /> MentorIA</h2>
        <button onClick={() => navigate('/login')} style={{ backgroundColor: '#EF4444', color: '#FFF', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>Sair</button>
      </header>

      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        
        {/* BARRA LATERAL FIXA - NUNCA MUDA E ACENDE O BOTÃO ATIVO */}
        <aside style={{ width: '220px', backgroundColor: '#FFF', borderRight: '1px solid #E4E4E7', padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <button style={estiloBotaoMenu('/home')} onClick={() => navigate('/home')}><FaHome /> Início</button>
          <button style={estiloBotaoMenu('/trilhas')} onClick={() => navigate('/home')}><FaBook /> Minhas Trilhas</button>
          <button style={estiloBotaoMenu('/chat')} onClick={() => navigate('/chat')}><FaRobot /> Mentor IA</button>
          <button style={estiloBotaoMenu('/perfil')} onClick={() => navigate('/home')}><FaUser /> Perfil</button>
        </aside>

        {/* 🔀 O MIOLO DA TELA MUTA AQUI DENTRO SEM MEXER NO RESTO */}
        <main style={{ flex: 1, padding: '30px', boxSizing: 'border-box', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <Outlet /> 
        </main>

      </div>
    </div>
  );
};

export default Layout;