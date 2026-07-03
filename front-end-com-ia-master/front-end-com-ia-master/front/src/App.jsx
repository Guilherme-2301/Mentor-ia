import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login.jsx';
import Cadastro from './pages/Cadastro.jsx';
import Home from './pages/Home.jsx';
import ChatPage from './pages/ChatPage.jsx';
import EditarTrilha from './pages/EditarTrilha.jsx';
import EditarPerfil from './pages/EditarPerfil.jsx';
import AlterarSenha from './pages/AlterarSenha.jsx';
import VerificarNivel from './pages/VerificarNivel.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Telas de Acesso */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
        
        {/* Telas Internas do Sistema (Todas Padronizadas) */}
        <Route path="/home" element={<Home />} />
        <Route path="/chat" element={<ChatPage />} />
        <Route path="/editar-trilha" element={<EditarTrilha />} />
        <Route path="/editar-perfil" element={<EditarPerfil />} />
        <Route path="/alterar-senha" element={<AlterarSenha />} />
        <Route path="/verificar-nivel" element={<VerificarNivel />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;