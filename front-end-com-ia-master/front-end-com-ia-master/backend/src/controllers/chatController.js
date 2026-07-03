import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Inicializa lendo a chave correta e limpa direto do .env
const ai = new GoogleGenAI({
  apiKey: String(process.env.GEMINI_API_KEY || ".env").trim()
});

export async function perguntar(req, res) {
  try {
    const { pergunta } = req.body;

    if (!pergunta) {
      return res.status(400).json({ error: "A pergunta é obrigatória." });
    }

    console.log(`🤖 [MentorIA] Enviando requisição real para o Gemini: "${pergunta}"`);

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `
Você é a MentorIA, uma mentora de inteligência artificial desenvolvida para auxiliar alunos do SENAI.
Responda sempre em português, com explicações didáticas em tópicos e envie exemplos práticos de código se necessário.

Pergunta do estudante: ${pergunta}
`,
    });

    const respostaTexto = response.text || "Não consegui gerar um texto agora.";
    return res.status(200).json({ resposta: respostaTexto });

  } catch (error) {
    console.error("❌ Erro interno no Gemini:", error.message);
    
    return res.status(200).json({ 
      resposta: `🤖 **MentorIA - SENAI** Erro de autenticação com o Google. Por favor, certifique-se de colocar uma chave que comece com 'AIzaSy' no seu arquivo .env e reinicie o backend!` 
    });
  }
}

export async function listarHistorico(req, res) {
  return res.status(200).json([]);
}

export async function buscarHistorico(req, res) {
  return listarHistorico(req, res);
}