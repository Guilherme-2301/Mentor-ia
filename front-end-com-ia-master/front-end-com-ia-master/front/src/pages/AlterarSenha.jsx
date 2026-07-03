import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';

export default function AlterarSenha() {
  const navigate = useNavigate();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', width: '100vw', backgroundColor: '#FAFAFA', fontFamily: 'sans-serif' }}>
      <Header />
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <Sidebar />
        <main style={{ flex: 1, padding: '30px', boxSizing: 'border-box' }}>
          <h3 style={{ fontSize: '24px', color: '#18181B', marginBottom: '20px' }}>🔒 Alterar Senha</h3>
          
          <div style={{ backgroundColor: '#FFF', border: '1px solid #E4E4E7', borderRadius: '12px', padding: '24px', maxWidth: '500px' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 'bold', color: '#3F3F46', marginBottom: '6px' }}>Senha Atual</label>
            <input type="password" style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #E4E4E7', marginBottom: '16px', boxSizing: 'border-box' }} />

            <label style={{ display: 'block', fontSize: '14px', fontWeight: 'bold', color: '#3F3F46', marginBottom: '6px' }}>Nova Senha</label>
            <input type="password" style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #E4E4E7', marginBottom: '16px', boxSizing: 'border-box' }} />

            <label style={{ display: 'block', fontSize: '14px', fontWeight: 'bold', color: '#3F3F46', marginBottom: '6px' }}>Confirmar Nova Senha</label>
            <input type="password" style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #E4E4E7', marginBottom: '24px', boxSizing: 'border-box' }} />

            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button onClick={() => navigate('/editar-perfil')} style={{ padding: '10px 16px', border: '1px solid #E4E4E7', backgroundColor: '#FFF', borderRadius: '6px', cursor: 'pointer' }}>Cancelar</button>
              <button onClick={() => { alert('Senha alterada com sucesso!'); navigate('/editar-perfil'); }} style={{ padding: '10px 16px', border: 'none', backgroundColor: '#4F46E5', color: '#FFF', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>Salvar</button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}   