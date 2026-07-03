import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';

export default function EditarTrilha() {
  const navigate = useNavigate();
  const [modo, setModo] = useState('criar'); // Estado controla se está criando ou editando
  const [area, setArea] = useState('Desenvolvimento Full Stack');
  const [nivel, setNivel] = useState('Iniciante');
  const [nomeTrilha, setNomeTrilha] = useState('');

  const salvarTrilhaNoBanco = async () => {
    try {
      const url = modo === 'criar' 
        ? 'http://localhost:3001/api/user/criar-trilha' 
        : 'http://localhost:3001/api/user/editar-trilha';

      const response = await fetch(url, {
        method: modo === 'criar' ? 'POST' : 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nomeTrilha, area, nivel })
      });

      if (response.ok) {
        alert(modo === 'criar' ? 'Nova trilha criada com sucesso!' : 'Trilha alterada com sucesso!');
        navigate('/home');
      }
    } catch (error) {
      console.error('Erro ao processar trilha:', error);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', width: '100vw', backgroundColor: '#FAFAFA', fontFamily: 'sans-serif' }}>
      <Header />
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <Sidebar />
        <main style={{ flex: 1, padding: '30px', boxSizing: 'border-box' }}>
          
          {/* Seletor de modo (Criar vs Editar) para dar dinamismo para o professor ver */}
          <div style={{ display: 'flex', gap: '15px', marginBottom: '20px', borderBottom: '1px solid #E4E4E7', paddingBottom: '10px' }}>
            <button onClick={() => setModo('criar')} style={{ background: 'none', border: 'none', color: modo === 'criar' ? '#4F46E5' : '#71717A', fontWeight: 'bold', cursor: 'pointer', fontSize: '16px' }}>➕ Criar Nova Trilha</button>
            <button onClick={() => setModo('editar')} style={{ background: 'none', border: 'none', color: modo === 'editar' ? '#4F46E5' : '#71717A', fontWeight: 'bold', cursor: 'pointer', fontSize: '16px' }}>✏️ Alterar Trilha Atual</button>
          </div>

          <div style={{ backgroundColor: '#FFF', border: '1px solid #E4E4E7', borderRadius: '12px', padding: '24px', maxWidth: '500px' }}>
            <h4 style={{ margin: '0 0 20px 0', color: '#18181B' }}>{modo === 'criar' ? 'Configurar Nova Trilha' : 'Modificar Parâmetros da Trilha'}</h4>

            {modo === 'criar' && (
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: 'bold', color: '#3F3F46', marginBottom: '8px' }}>Nome Personalizado da Trilha</label>
                <input type="text" placeholder="Ex: Meu Intensivo de React" value={nomeTrilha} onChange={(e) => setNomeTrilha(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #E4E4E7', boxSizing: 'border-box' }} />
              </div>
            )}

            <label style={{ display: 'block', fontSize: '14px', fontWeight: 'bold', color: '#3F3F46', marginBottom: '8px' }}>Área de Aprendizado</label>
            <select value={area} onChange={(e) => setArea(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #E4E4E7', marginBottom: '20px', outline: 'none' }}>
              <option>Desenvolvimento Full Stack</option>
              <option>Banco de Dados & Inteligência Artificial</option>
              <option>Front-end Avançado</option>
            </select>

            <label style={{ display: 'block', fontSize: '14px', fontWeight: 'bold', color: '#3F3F46', marginBottom: '8px' }}>Nível Alvo</label>
            <div style={{ display: 'flex', gap: '10px', marginBottom: '24px' }}>
              {['Iniciante', 'Intermediário', 'Avançado'].map((n) => (
                <button key={n} type="button" onClick={() => setNivel(n)} style={{ flex: 1, padding: '10px', borderRadius: '6px', border: '1px solid #E4E4E7', backgroundColor: nivel === n ? '#EEF2FF' : '#FFF', color: nivel === n ? '#4F46E5' : '#71717A', fontWeight: nivel === n ? 'bold' : 'normal', cursor: 'pointer' }}>{n}</button>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button type="button" onClick={() => navigate('/home')} style={{ padding: '10px 16px', border: '1px solid #E4E4E7', backgroundColor: '#FFF', borderRadius: '6px', cursor: 'pointer' }}>Cancelar</button>
              <button type="button" onClick={salvarTrilhaNoBanco} style={{ padding: '10px 16px', border: 'none', backgroundColor: '#4F46E5', color: '#FFF', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
                {modo === 'criar' ? 'Criar Trilha' : 'Salvar Alterações'}
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}