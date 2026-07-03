import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import sequelize from "./config/database.js";
import { GoogleGenAI } from "@google/genai";

import authRoutes from "./routes/authRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import trilhaRoutes from "./routes/trilhaRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Inicializa a IA com segurança puxando do .env
const ai = new GoogleGenAI({
  apiKey: String(process.env.GEMINI_API_KEY || "").trim()
});

// 🌟 NOSSO BANCO DE DADOS DINÂMICO DE TRILHAS (Começa com a padrão do SENAI)
const listaDeTrilhasDoUsuario = [
  {
    id: 1,
    titulo: "Desenvolvimento Web com IA",
    descricao: "Aprenda a criar aplicações modernas utilizando React, Node.js e a API do Gemini.",
    cargaHoraria: "40h",
    planoEnsino: "### Plano de Ensino Padrão\n\n1. Introdução ao React\n2. Criando APIs em Node.js\n3. Integração com a API do Gemini."
  }
];

// Envia a lista atualizada para renderizar na Home
app.get("/trilhas/usuario", (req, res) => res.json(listaDeTrilhasDoUsuario));
app.get("/api/trilhas/usuario", (req, res) => res.json(listaDeTrilhasDoUsuario));

// =======================================================
// 🌟 GERAÇÃO DO PLANO DE ENSINO VIA IA NA CRIAÇÃO DA TRILHA
// =======================================================
app.post("/api/user/criar-trilha", async (req, res) => {
  try {
    const { nomeTrilha, area, nivel } = req.body;
    const temaFoco = nomeTrilha || area;

    console.log(`\n🤖 [MentorIA] Gerando Plano de Ensino com IA para a trilha: "${temaFoco}"...`);

    let planoGeradoPelaIA = "";

    try {
      // 🚀 Chamada real ao Gemini para montar o plano de ensino do aluno
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Você é a MentorIA do SENAI. O aluno acabou de solicitar a criação de uma trilha de estudos personalizada.
        Nome/Tema pedido: "${temaFoco}"
        Área: "${area}"
        Nível do Aluno: "${nivel}"
        
        Gere um "Plano de Ensino" estruturado em tópicos contendo:
        1. Objetivo Geral do curso.
        2. Cronograma dividido em 3 Módulos práticos.
        3. Um pequeno exemplo ou exercício sugerido para o aluno fixar a competência.
         Seja direto, didático e use formatação Markdown limpa.`,
      });

      planoGeradoPelaIA = response.text || "Não foi possível gerar os detalhes do plano.";
    } catch (apiError) {
      console.error("❌ Falha na API do Gemini, usando plano reserva:", apiError.message);
      planoGeradoPelaIA = `### Plano de Ensino Prático (Modo Simulado)\n\n* **Módulo 1:** Fundamentos de ${area} (${nivel})\n* **Módulo 2:** Desenvolvimento de Projetos com ${temaFoco}\n* **Módulo 3:** Práticas e Deploy Acadêmico.`;
    }

    // Monta a nova trilha completa com o plano injetado nela
    const novaTrilha = {
      id: listaDeTrilhasDoUsuario.length + 1,
      titulo: temaFoco,
      descricao: `Foco em ${area}. Nível: ${nivel}. Clique para ver o Plano de Ensino da IA.`,
      cargaHoraria: "36h",
      planoEnsino: planoGeradoPelaIA // 🧠 Aqui fica o plano guardado!
    };
    
    listaDeTrilhasDoUsuario.push(novaTrilha);
    console.log(`💾 [Trilha + Plano Salvo] Adicionado com sucesso!`);

    return res.status(201).json({ success: true, message: "Trilha e plano criados com sucesso!" });
  } catch (error) {
    console.error("Erro geral no endpoint:", error);
    return res.status(500).json({ error: "Erro interno no servidor." });
  }
});

// Endpoint para buscar o plano específico de uma trilha quando clicada
app.get("/api/user/trilha/:id/plano", (req, res) => {
  const trilha = listaDeTrilhasDoUsuario.find(t => t.id === parseInt(req.params.id));
  if (!trilha) return res.status(404).json({ error: "Trilha não encontrada." });
  return res.json({ planoEnsino: trilha.planoEnsino });
});

// Rota de salvar avaliação
app.post("/api/user/salvar-avaliacao", async (req, res) => {
  try {
    const { respostas } = req.body;
    return res.status(200).json({ success: true, nivelCalculado: "Intermediário" });
  } catch (error) {
    return res.status(500).json({ error: "Erro." });
  }
});

app.put("/api/user/editar-trilha", (req, res) => res.json({ message: "OK" }));
app.put("/api/user/editar-perfil", (req, res) => res.json({ message: "OK" }));
app.put("/api/user/alterar-senha", (req, res) => res.json({ message: "OK" }));

app.use("/auth", authRoutes);
app.use("/chat", chatRoutes);
app.use("/trilhas", trilhaRoutes);

app.get("/", (req, res) => res.json({ mensagem: "Backend Online" }));

sequelize.sync({ alter: true }).then(() => {
  app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
});