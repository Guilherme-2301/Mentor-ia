import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';

export default function Home() {
  const navigate = useNavigate();
  const [trilhas, setTrilhas] = useState([]);
  const [planoSelecionado, setPlanoSelecionado] = useState(null); // 🔥 Controla qual plano exibir no Modal

  // 🔄 Busca as trilhas atualizadas do backend (as padrões + as novas criadas)
  const carregarTrilhas = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/trilhas/usuario');
      if (response.ok) {
        const dados = await response.json();
        setTrilhas(dados);
      }
    } catch (error) {
      console.error("Erro ao carregar trilhas:", error);
    }
  };

  useEffect(() => {
    carregarTrilhas();
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', width: '100vw', backgroundColor: '#FAFAFA', fontFamily: 'sans-serif' }}>
      <Header />
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <Sidebar />
        <main style={{ flex: 1, padding: '30px', boxSizing: 'border-box', overflowY: 'auto' }}>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <div>
              <h3 style={{ fontSize: '24px', color: '#18181B', margin: 0 }}>🎯 Suas Trilhas de Aprendizado</h3>
              <p style={{ color: '#71717A', fontSize: '14px', marginTop: '4px' }}>Clique em uma trilha para abrir o Plano de Ensino gerado pela Inteligência Artificial.</p>
            </div>
            <button onClick={() => navigate('/editar-trilha')} style={{ padding: '10px 16px', backgroundColor: '#4F46E5', color: '#FFF', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>
              ➕ Nova Trilha
            </button>
          </div>

          {/* 🗂️ GRID DE TRILHAS DO ALUNO */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
            {trilhas.map((trilha) => (
              <div 
                key={trilha.id} 
                onClick={() => setPlanoSelecionado(trilha)} // 🌟 Define a trilha clicada para abrir o Modal
                style={{ 
                  backgroundColor: '#FFF', 
                  border: '1px solid #E4E4E7', 
                  borderRadius: '12px', 
                  padding: '20px', 
                  cursor: 'pointer', 
                  boxShadow: '0 1px 3px rgba(0,0,0,0.02)',
                  transition: 'transform 0.2s, box-shadow 0.2s'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.05)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.02)'; }}
              >
                <span style={{ fontSize: '12px', color: '#4F46E5', fontWeight: 'bold', backgroundColor: '#EEF2FF', padding: '4px 8px', borderRadius: '4px' }}>
                  ⏱️ {trilha.cargaHoraria || '40h'}
                </span>
                <h4 style={{ fontSize: '18px', color: '#18181B', margin: '12px 0 8px 0' }}>{trilha.titulo}</h4>
                <p style={{ color: '#71717A', fontSize: '14px', margin: 0, lineHeight: '1.4' }}>{trilha.descricao}</p>
                
                <div style={{ marginTop: '16px', fontSize: '12px', color: '#4F46E5', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  Ver Plano de Ensino da IA →
                </div>
              </div>
            ))}
          </div>

          {/* 📑 MODAL FLUTUANTE PARA O PLANO DE ENSINO DA IA */}
          {planoSelecionado && (
            <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(0,0,0,0.4)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 999 }}>
              <div style={{ backgroundColor: '#FFF', width: '90%', maxWidth: '600px', borderRadius: '12px', padding: '24px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', maxHeight: '80vh', overflowY: 'auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #E4E4E7', paddingBottom: '12px', marginBottom: '16px' }}>
                  <h4 style={{ margin: 0, fontSize: '20px', color: '#18181B' }}>📋 Plano de Ensino: {planoSelecionado.titulo}</h4>
                  <button onClick={() => setPlanoSelecionado(null)} style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', color: '#71717A' }}>&times;</button>
                </div>
                
                {/* Exibe o texto puro ou markdown gerado pelo Gemini */}
                <div style={{ whiteSpace: 'pre-wrap', color: '#3F3F46', fontSize: '14px', lineHeight: '1.6' }}>
                  {planoSelecionado.planoEnsino}
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '24px', borderTop: '1px solid #E4E4E7', paddingTop: '12px' }}>
                  <button onClick={() => setPlanoSelecionado(null)} style={{ padding: '8px 16px', backgroundColor: '#4F46E5', color: '#FFF', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>
                    Fechar Plano
                  </button>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}