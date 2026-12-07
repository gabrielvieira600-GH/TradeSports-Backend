import { useMemo, useState } from 'react';
import Link from 'next/link';
import styled from 'styled-components';

// A demonstração é fictícia: nenhuma consulta à API, saldo ou negociação real.
const CLUBES = [
  { id: 'fla', nome: 'Flamengo', posicao: 9, emoji: '🔴' },
  { id: 'pal', nome: 'Palmeiras', posicao: 5, emoji: '🟢' },
  { id: 'bot', nome: 'Botafogo', posicao: 13, emoji: '⚫' },
];
const PRECO_BASE = 5;
const PRECO_POR_POSICAO = (posicao) => Math.floor(Math.round(PRECO_BASE * Math.pow(1.05, 20 - posicao) * 100) / 5) * 0.05;
const dinheiro = (n) => `T$ ${Number(n).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default function DesafioVisitante() {
  const [selecao, setSelecao] = useState(CLUBES[0].id);
  const [cenario, setCenario] = useState('subiu');
  const clube = CLUBES.find((item) => item.id === selecao) || CLUBES[0];
  const resultado = useMemo(() => {
    const posicaoFinal = Math.max(1, Math.min(20, clube.posicao + (cenario === 'subiu' ? -1 : 1)));
    const precoOriginal = PRECO_POR_POSICAO(clube.posicao);
    const precoFinal = PRECO_POR_POSICAO(posicaoFinal);
    const quantidade = 10;
    return { posicaoFinal, precoOriginal, precoFinal, quantidade, diferenca: Number(((precoFinal - precoOriginal) * quantidade).toFixed(2)) };
  }, [clube, cenario]);
  return (
    <Area aria-labelledby="desafio-visitante-titulo">
      <Topo>
        <div><Etiqueta>🎮 EXPERIMENTE ANTES DE CADASTRAR</Etiqueta>
          <h2 id="desafio-visitante-titulo">Você entende de futebol? <strong>Teste uma decisão.</strong></h2>
          <p>Você começa com T$ 1.000 virtuais. Escolha um clube e veja como uma posição na tabela muda o valor da sua carteira.</p>
        </div>
        <Selo>Sem dinheiro real • Simulação</Selo>
      </Topo>
      <Corpo>
        <Painel>
          <Legenda>1. Escolha seu clube</Legenda>
          <Clubes role="group" aria-label="Escolha o clube da simulação">
            {CLUBES.map((c) => <Clube type="button" key={c.id} $ativo={c.id === selecao} aria-pressed={c.id === selecao} onClick={() => setSelecao(c.id)}>
              <span aria-hidden="true">{c.emoji}</span><strong>{c.nome}</strong><small>Posição ilustrativa: {c.posicao}º</small>
            </Clube>)}
          </Clubes>
          <Legenda>2. O que acontece na próxima rodada?</Legenda>
          <Cenarios role="group" aria-label="Escolha o resultado da classificação">
            <Cenario type="button" $ativo={cenario === 'subiu'} aria-pressed={cenario === 'subiu'} onClick={() => setCenario('subiu')}>↗ Sobe uma posição</Cenario>
            <Cenario type="button" $ativo={cenario === 'caiu'} aria-pressed={cenario === 'caiu'} onClick={() => setCenario('caiu')}>↘ Cai uma posição</Cenario>
          </Cenarios>
        </Painel>
        <Resultado aria-live="polite">
          <CabecalhoResultado><span>MINHA CARTEIRA EXPERIMENTAL</span><b>Saldo inicial: T$ 1.000,00</b></CabecalhoResultado>
          <Info><span>10 cotas de {clube.nome}</span><strong>{dinheiro(resultado.precoOriginal * 10)}</strong></Info>
          <Info><span>Clube passa para {resultado.posicaoFinal}º</span><strong>{dinheiro(resultado.precoFinal * 10)}</strong></Info>
          <Destaque $positivo={resultado.diferenca >= 0}><small>Variação simulada da posição</small><strong>{resultado.diferenca > 0 ? '+' : resultado.diferenca < 0 ? '−' : ''}{dinheiro(Math.abs(resultado.diferenca))}</strong></Destaque>
          <small>Valores ilustrativos com regra de preço por posição e 10 cotas. Não são a classificação, a cotação ou um resultado real.</small>
          <Comecar href="/cadastro?origem=desafio">Montar minha carteira de verdade →</Comecar>
        </Resultado>
      </Corpo>
      <Rodape>⚽ Seus rivais já têm opinião sobre futebol. No jogo, cada escolha vale pontos para a sua estratégia.</Rodape>
    </Area>
  );
}
const Area=styled.section`position:relative;z-index:2;max-width:1200px;margin:4px auto 42px;padding:26px;border:1px solid rgba(115,160,255,.22);border-radius:24px;background:linear-gradient(125deg,#0d1c35,#0a1224 65%,#101b34);box-shadow:0 24px 60px rgba(1,4,15,.24);@media(max-width:750px){margin:8px 14px 30px;padding:18px;border-radius:18px}`;
const Topo=styled.div`display:flex;align-items:flex-start;justify-content:space-between;gap:16px;margin-bottom:24px;h2{font-size:clamp(1.45rem,3vw,2.1rem);margin:10px 0 8px;color:white;line-height:1.15;letter-spacing:-.035em}h2 strong{color:#d8ff35}p{color:#b7c6e3;font-size:.91rem;line-height:1.6;margin:0;max-width:680px}@media(max-width:700px){flex-direction:column}`;
const Etiqueta=styled.span`font-size:.68rem;letter-spacing:.12em;font-weight:900;color:#70ecba`;
const Selo=styled.span`display:block;white-space:nowrap;border:1px solid #294362;background:#0c2238;color:#a5b8cf;padding:8px 12px;border-radius:999px;font-size:.67rem;font-weight:700`;
const Corpo=styled.div`display:grid;grid-template-columns:1fr .88fr;gap:16px;@media(max-width:800px){grid-template-columns:1fr}`;
const Painel=styled.div`display:flex;flex-direction:column;gap:14px`;
const Legenda=styled.strong`font-size:.79rem;color:#e0eaff`;
const Clubes=styled.div`display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;@media(max-width:490px){grid-template-columns:1fr}`;
const Clube=styled.button`display:flex;flex-direction:column;gap:7px;align-items:flex-start;cursor:pointer;text-align:left;min-width:0;padding:16px 12px;border-radius:14px;background:${p=>p.$ativo?'#1d3c62':'#101f36'};border:1px solid ${p=>p.$ativo?'#8df4c0':'#263b56'};color:#f3f8ff;box-shadow:${p=>p.$ativo?'0 0 0 1px #8df4c033':'none'};font:inherit;font-size:.77rem;span{font-size:1.3rem}small{font-size:.63rem;color:#a6bad5}`;
const Cenarios=styled.div`display:flex;gap:10px;flex-wrap:wrap`;
const Cenario=styled.button`border-radius:11px;padding:12px 14px;cursor:pointer;background:${p=>p.$ativo?'#174c75':'#14243a'};border:1px solid ${p=>p.$ativo?'#7ac1ff':'#30415c'};font:inherit;font-size:.75rem;font-weight:700;color:#dce8f8`;
const Resultado=styled.div`display:flex;flex-direction:column;gap:12px;border:1px solid rgba(139,166,211,.16);border-radius:16px;background:#091528;padding:21px;>small{color:#8193ae;line-height:1.55;font-size:.68rem}`;
const CabecalhoResultado=styled.div`display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;color:#9aabd0;font-size:.66rem;letter-spacing:.05em;b{color:#b0f7d9}`;
const Info=styled.div`display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid #243750;color:#c1cce0;font-size:.77rem;strong{color:white}`;
const Destaque=styled.div`display:flex;justify-content:space-between;align-items:center;gap:10px;padding:13px;border-radius:12px;background:${p=>p.$positivo?'#123928':'#432028'};color:${p=>p.$positivo?'#a4ffca':'#ffc0c0'};small{font-size:.7rem}strong{font-size:1.55rem}`;
const Comecar=styled(Link)`display:block;text-align:center;padding:14px 10px;background:#caff30;color:#0c1b1c;border-radius:12px;font-weight:900;text-decoration:none;font-size:.86rem;transition:transform .2s;&:hover{transform:translateY(-2px)}`;
const Rodape=styled.p`font-size:.76rem;color:#91a6c8;margin:20px 0 0;line-height:1.5`;
