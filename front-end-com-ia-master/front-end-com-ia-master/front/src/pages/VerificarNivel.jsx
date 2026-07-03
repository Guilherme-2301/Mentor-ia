import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';

const QUESTOES = [
  {
    id: 1,
    nivel: 'NÍVEL: INICIANTE',
    pergunta: 'O que significa HTML?',
    opcoes: [
      { id: 'A', text: 'Hyper Text Markup Language (Linguagem de Marcação)' },
      { id: 'B', text: 'High Tech Modern Language (Linguagem de Programação)' },
      { id: 'C', text: 'Hyperlinks and Text Management System' }
    ]
  },
  {
    id: 2,
    nivel: 'NÍVEL: INTERMEDIÁRIO',
    pergunta: 'Qual palavra-chave é usada para criar um componente funcional no React?',
    opcoes: [
      { id: 'A', text: 'class' },
      { id: 'B', text: 'function ou const' },
      { id: 'C', text: 'new Component' }
    ]
  },
  {
    id: 3,
    nivel: 'NÍVEL: AVANÇADO',
    pergunta: 'Para que serve o hook useEffect no React?',
    opcoes: [
      { id: 'A', text: 'Para estilizar elementos HTML inline' },
      { id: 'B', text: 'Para gerenciar rotas da aplicação' },
      { id: 'C', text: 'Para lidar com efeitos colaterais (como buscar dados na API)' }
    ]
  }
];

export default function VerificarNivel() {
  const navigate = useNavigate();
  const [iniciado, setIniciado] = useState(false); // 🔥 Controla a tela inicial de introdução
  const [indexAtual, setIndexAtual] = useState(0);
  const [respostas, setRespostas] = useState({});
  const [opcaoSelecionada, setOpcaoSelecionada] = useState(null);

  const questaoAtual = QUESTOES[indexAtual];
  const totalQuestoes = QUESTOES.length;

  const lidarComProximo = async () => {
    if (!opcaoSelecionada) {
      alert('Por favor, selecione uma alternativa antes de prosseguir.');
      return;
    }

    const novasRespostas = { ...respostas, [questaoAtual.id]: opcaoSelecionada };
    setRespostas(novasRespostas);

    if (indexAtual < totalQuestoes - 1) {
      setIndexAtual(indexAtual + 1);
      setOpcaoSelecionada(null);
    } else {
      try {
        const response = await fetch('http://localhost:3001/api/user/salvar-avaliacao', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ respostas: novasRespostas })
        });

        if (response.ok) {
          const dados = await response.json();
          alert(`Avaliação concluída! Seu nível salvo foi: ${dados.nivelCalculado}`);
          navigate('/home');
        } else {
          alert('Erro ao salvar avaliação no servidor.');
        }
      } catch (error) {
        console.error('Erro na requisição:', error);
      }
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', width: '100vw', backgroundColor: '#FAFAFA', fontFamily: 'sans-serif' }}>
      <Header />
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <Sidebar />
        <main style={{ flex: 1, padding: '30px', boxSizing: 'border-box' }}>
          
          <div style={{ marginBottom: '20px' }}>
            <h3 style={{ fontSize: '24px', color: '#18181B', margin: 0 }}>📋 Avaliação de Nível</h3>
            <p style={{ color: '#71717A', fontSize: '14px', marginTop: '4px' }}>Descubra seu nível para o MentorIA montar seu cronograma perfeito.</p>
          </div>

          {!iniciado ? (
            /* 🌟 TELA INICIAL COM OPÇÃO DE INICIAR AVALIAÇÃO */
            <div style={{ backgroundColor: '#FFF', border: '1px solid #E4E4E7', borderRadius: '12px', padding: '35px', maxWidth: '600px', textAlign: 'center' }}>
              <h4 style={{ fontSize: '20px', color: '#18181B', margin: '0 0 12px 0' }}>Pronto para começar?</h4>
              <p style={{ color: '#71717A', fontSize: '14px', marginBottom: '24px', lineHeight: '1.5' }}>
                Responda a {totalQuestoes} perguntas técnicas rápidas para calibrar as suas trilhas personalizadas de estudo.
              </p>
              <button onClick={() => setIniciado(true)} style={{ padding: '12px 32px', border: 'none', backgroundColor: '#4F46E5', color: '#FFF', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '15px' }}>
                Iniciar Avaliação
              </button>
            </div>
          ) : (
            /* FLUXO DO QUESTIONÁRIO ATIVO */
            <div style={{ maxWidth: '600px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: '#71717A', marginBottom: '6px' }}>
                <span>Progresso</span>
                <strong>{indexAtual + 1} / {totalQuestoes} questões</strong>
              </div>
              <div style={{ width: '100%', height: '8px', backgroundColor: '#E4E4E7', borderRadius: '4px', overflow: 'hidden', marginBottom: '20px' }}>
                <div style={{ width: `${((indexAtual + 1) / totalQuestoes) * 100}%`, height: '100%', backgroundColor: '#4F46E5', transition: 'width 0.3s ease' }}></div>
              </div>

              <div style={{ backgroundColor: '#FFF', border: '1px solid #E4E4E7', borderRadius: '12px', padding: '24px', marginBottom: '20px' }}>
                <span style={{ fontSize: '11px', color: '#4F46E5', fontWeight: 'bold', backgroundColor: '#EEF2FF', padding: '4px 8px', borderRadius: '4px' }}>
                  {questaoAtual.nivel}
                </span>
                <h4 style={{ fontSize: '18px', color: '#18181B', margin: '14px 0 20px 0' }}>{questaoAtual.pergunta}</h4>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {questaoAtual.opcoes.map((opt) => (
                    <label key={opt.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '14px', border: opcaoSelecionada === opt.id ? '1px solid #4F46E5' : '1px solid #E4E4E7', borderRadius: '8px', cursor: 'pointer', backgroundColor: opcaoSelecionada === opt.id ? '#F8FAFC' : '#FFF' }}>
                      <input type="radio" name="options" checked={opcaoSelecionada === opt.id} onChange={() => setOpcaoSelecionada(opt.id)} style={{ accentColor: '#4F46E5' }} />
                      <span style={{ fontSize: '14px', color: '#18181B' }}>{opt.text}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <button onClick={() => indexAtual > 0 ? setIndexAtual(indexAtual - 1) : setIniciado(false)} style={{ padding: '10px 20px', border: '1px solid #E4E4E7', backgroundColor: '#FFF', borderRadius: '6px', cursor: 'pointer' }}>Voltar</button>
                <button onClick={lidarComProximo} style={{ padding: '10px 20px', border: 'none', backgroundColor: '#4F46E5', color: '#FFF', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
                  {indexAtual === totalQuestoes - 1 ? 'Finalizar' : 'Próximo'}
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}