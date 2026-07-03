import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FaHome, FaRobot, FaUser, FaBook, FaGraduationCap } from 'react-icons/fa';

export default function Sidebar() {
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
    <aside style={{ width: '220px', backgroundColor: '#FFF', borderRight: '1px solid #E4E4E7', padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <button style={estiloBotaoMenu('/home')} onClick={() => navigate('/home')}><FaHome /> Início</button>
      <button style={estiloBotaoMenu('/editar-trilha')} onClick={() => navigate('/editar-trilha')}><FaBook /> Minhas Trilhas</button>
      <button style={estiloBotaoMenu('/chat')} onClick={() => navigate('/chat')}><FaRobot /> Mentor IA</button>
      <button style={estiloBotaoMenu('/verificar-nivel')} onClick={() => navigate('/verificar-nivel')}><FaGraduationCap /> Avaliação de Nível</button>
      <button style={estiloBotaoMenu('/editar-perfil')} onClick={() => navigate('/editar-perfil')}><FaUser /> Perfil</button>
    </aside>
  );
}