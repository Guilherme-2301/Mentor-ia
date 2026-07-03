import { Router } from "express";
import { perguntar } from "../controllers/chatController.js";

const router = Router();

// Rota principal para o envio de perguntas ao Gemini
router.post("/perguntar", perguntar);

// Rota alternativa de histórico criada diretamente aqui para evitar erros
router.get("/", (req, res) => {
  return res.status(200).json([]);
});

export default router;