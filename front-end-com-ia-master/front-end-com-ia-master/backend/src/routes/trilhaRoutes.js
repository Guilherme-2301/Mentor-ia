import { Router } from "express";

const router = Router();

// Rota para listar as trilhas (O Front-end chama isso logo que a página carrega)
router.get("/", (req, res) => {
  // Retorna uma trilha padrão do SENAI para a tela não ficar vazia
  return res.status(200).json([
    {
      id: 1,
      titulo: "Desenvolvimento Web com IA",
      descricao: "Aprenda a criar aplicações modernas utilizando React, Node.js e a API do Gemini.",
      cargaHoraria: "40h"
    }
  ]);
});

// Rota para buscar uma trilha específica por ID
router.get("/:id", (req, res) => {
  return res.status(200).json({
    id: 1,
    titulo: "Desenvolvimento Web com IA",
    conteudo: "Módulos de React, Integração de APIs e Prompts para IA."
  });
});

export default router;