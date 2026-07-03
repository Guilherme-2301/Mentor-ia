const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// Garante o mapeamento correto das URLs chamadas pelas páginas
router.post('/criar-trilha', userController.criarTrilha);
router.put('/editar-trilha', userController.atualizarTrilha);
router.post('/salvar-avaliacao', userController.salvarAvaliacao);

// Outras rotas do seu sistema
router.put('/editar-perfil', userController.atualizarPerfil);
router.put('/alterar-senha', userController.alterarSenha);

module.exports = router;