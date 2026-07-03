import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaClock, FaGraduationCap } from 'react-icons/fa';

const HomeContent = () => {
  const navigate = useNavigate();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflowY: 'auto' }}>
      <div style={{ marginBottom: '30px' }}>
        <h3 style={{ fontSize: '28px', color: '#18181B', margin: '0 0 8px 0' }}>Bem-vindo ao MentorIA, Guilherme!</h3>
        <p style={{ color: '#71717A', margin: 0, fontSize: '15px' }}>Escolha uma das opções na barra lateral ou clique no Mentor IA para iniciar sua mentoria inteligente.</p>
      </div>

      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        {/* Últimas Trilhas */}
        <div style={{ flex: 1, minWidth: '320px', backgroundColor: '#FFF', borderRadius: '12px', border: '1px solid #E4E4E7', padding: '24px' }}>
          <h4 style={{ color: '#4F46E5', margin: '0 0 16px 0', fontSize: '16px', fontWeight: 'bold' }}>Últimas Trilhas</h4>
          
          <div style={{ border: '1px solid #F4F4F5', backgroundColor: '#FAFAFA', borderRadius: '8px', padding: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#4F46E5', fontWeight: 'bold', fontSize: '11px', marginBottom: '6px' }}>
              <FaGraduationCap /> EM ANDAMENTO
            </div>
            <h5 style={{ fontSize: '16px', color: '#18181B', margin: '0 0 8px 0' }}>Desenvolvimento Web Full Stack com IA</h5>
            <p style={{ color: '#71717A', fontSize: '13px', margin: '0 0 16px 0', lineHeight: '1.4' }}>
              Aprenda a estruturar APIs velozes utilizando Node.js, interfaces com React e integração com Gemini.
            </p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px', color: '#A1A1AA' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><FaClock /> 40h</span>
              <button onClick={() => navigate('/chat')} style={{ backgroundColor: '#4F46E5', color: '#FFF', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', fontSize: '12px' }}>Continuar</button>
            </div>
          </div>
        </div>

        {/* Falar com a IA */}
        <div style={{ width: '300px', backgroundColor: '#FFF', borderRadius: '12px', border: '1px solid #E4E4E7', padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h4 style={{ color: '#4F46E5', margin: '0 0 8px 0', fontSize: '16px', fontWeight: 'bold' }}>Falar com a IA 🤖</h4>
            <p style={{ color: '#71717A', margin: 0, fontSize: '13px', lineHeight: '1.4' }}>Clique aqui para abrir o chat de estudos diretamente.</p>
          </div>
          <button onClick={() => navigate('/chat')} style={{ backgroundColor: '#4F46E5', color: '#FFF', border: 'none', width: '100%', padding: '10px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', marginTop: '20px' }}>Abrir Chat</button>
        </div>
      </div>
    </div>
  );
};

export default HomeContent;