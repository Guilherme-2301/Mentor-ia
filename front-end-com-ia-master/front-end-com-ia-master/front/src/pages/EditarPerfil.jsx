import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import { FaUserCircle } from 'react-icons/fa';

export default function EditarPerfil() {
  const navigate = useNavigate();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', width: '100vw', backgroundColor: '#FAFAFA', fontFamily: 'sans-serif' }}>
      <Header />
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <Sidebar />
        <main style={{ flex: 1, padding: '30px', boxSizing: 'border-box' }}>
          <h3 style={{ fontSize: '24px', color: '#18181B', marginBottom: '20px' }}>👤 Editar Perfil</h3>
          
          <div style={{ backgroundColor: '#FFF', border: '1px solid #E4E4E7', borderRadius: '12px', padding: '24px', maxWidth: '500px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
              <FaUserCircle size={60} style={{ color: '#4F46E5' }} />
              <div>
                <h4 style={{ margin: 0, fontSize: '18px', color: '#18181B' }}>Guilherme da Silva Neves</h4>
                <p style={{ margin: 0, fontSize: '14px', color: '#71717A' }}>guilherme_da-neves@estudante.sesisenai.org.br</p>
              </div>
            </div>

            <label style={{ display: 'block', fontSize: '14px', fontWeight: 'bold', color: '#3F3F46', marginBottom: '6px' }}>Nome</label>
            <input type="text" defaultValue="Guilherme da Silva Neves" style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #E4E4E7', marginBottom: '16px', boxSizing: 'border-box' }} />

            <label style={{ display: 'block', fontSize: '14px', fontWeight: 'bold', color: '#3F3F46', marginBottom: '6px' }}>E-mail</label>
            <input type="email" defaultValue="guilherme_da-neves@estudante.sesisenai.org.br" style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #E4E4E7', marginBottom: '20px', boxSizing: 'border-box' }} />

            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={() => navigate('/alterar-senha')} style={{ marginRight: 'auto', color: '#4F46E5', background: 'none', border: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: '500' }}>Alterar Senha</button>
              <button onClick={() => navigate('/home')} style={{ padding: '10px 16px', border: '1px solid #E4E4E7', backgroundColor: '#FFF', borderRadius: '6px', cursor: 'pointer' }}>Cancelar</button>
              <button onClick={() => { alert('Perfil atualizado!'); navigate('/home'); }} style={{ padding: '10px 16px', border: 'none', backgroundColor: '#4F46E5', color: '#FFF', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>Salvar</button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}