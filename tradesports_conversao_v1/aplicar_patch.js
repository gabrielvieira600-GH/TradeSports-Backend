#!/usr/bin/env node
'use strict';
const fs=require('fs');
const path=require('path');
const crypto=require('crypto');
const args=process.argv.slice(2);
const value=(key,def)=>{const i=args.indexOf(key); return i<0?def:args[i+1];};
const modo=args.includes('--apply')?'apply':args.includes('--check')?'check':null;
if(!modo){console.error('Uso: node aplicar_patch.js --frontend ./frontend --check|--apply');process.exit(2);}
const frontend=path.resolve(process.cwd(),value('--frontend','./frontend'));
const src=path.dirname(__filename);
const files=[['pages/index.js','home'],['pages/cadastro.js','cadastro'],['pages/como-funciona.js','como'],['components/DesafioVisitante.js','new']];
function unique(original,from,to,label){const hits=original.split(from).length-1;if(hits!==1)throw new Error(`${label}: trecho esperado 1 vez, encontrado ${hits}. Nada foi alterado.`);return original.replace(from,to);}
function patchHome(text){
  text=unique(text,'import LiveMarketTable from "../components/LiveMarketTable";','import LiveMarketTable from "../components/LiveMarketTable";\nimport DesafioVisitante from "../components/DesafioVisitante";','home import');
  text=unique(text,'<LiveDot /> O esporte virou mercado','<LiveDot /> SUA NOVA ARENA ESPORTIVA','home eyebrow');
  text=unique(text,'Sua leitura do jogo.\n            <br />\n            <GradientText>Agora em movimento.</GradientText>','Você entende de futebol?\n            <br />\n            <GradientText>Prove jogando.</GradientText>','home title');
  text=unique(text,'Negocie cotas virtuais de clubes, monte sua carteira e transforme\n            cada rodada em uma nova decisão estratégica.','Comece com T$ 1.000 virtuais, escolha os clubes em que acredita e dispute o ranking.\n            A tabela muda, sua carteira muda e a próxima jogada é sua.','home subtitle');
  text=unique(text,'Começar agora <FiArrowRight />','Criar meu jogador grátis <FiArrowRight />','home CTA');
  text=unique(text,'<FiBookOpen /> Entenda a TradeSports','<FiBookOpen /> Como se joga?','home secondary CTA');
  text=unique(text,'</Hero>\n\n      <ProofBar>','</Hero>\n\n      <DesafioVisitante />\n\n      <ProofBar>','home simulator');
  text=unique(text,'<strong>Mercado</strong>\n          <span>oferta e demanda reais</span>','<strong>Jogo</strong>\n          <span>escolha, valorize e compita</span>','home proof');
  text=unique(text,'<strong>T$ 8.642,90</strong>','<strong>T$ 1.084,00</strong>','home example 1');
  text=unique(text,'<PortfolioChange>+ T$ 684,12</PortfolioChange>','<PortfolioChange>+ T$ 84,00</PortfolioChange>','home example 2');
  text=unique(text,'<strong>+8,59%</strong>','<strong>+8,40%</strong>','home example 3');
  text=unique(text,'Veja o esporte com olhos de mercado.','Entre no jogo e desafie seus amigos.','home final CTA');
  return text;
}
function patchCadastro(text){
  const ini='export default function Cadastro() {';
  const fim='function LegalModal({ title, text, onClose, onAccept }) {';
  if(text.split(ini).length!==2||text.split(fim).length!==2)throw new Error('cadastro: função de página não identificada de forma única.');
  const nova=fs.readFileSync(path.join(src,'files/frontend/CadastroComponent.txt'),'utf8');
  return text.slice(0,text.indexOf(ini))+nova+text.slice(text.indexOf(fim));
}
function patchComo(text){
  // A TradeSports opera no modelo IPO dinâmico. A documentação não pode depender de build flag diferente do backend.
  text=unique(text,'const IPO_ATIVO = process.env.NEXT_PUBLIC_MARKET_MODE === "IPO";','const IPO_ATIVO = true; // Modelo comercial atual: IPO dinâmico por clube; secundário após 1.000 cotas.','modo IPO docs');
  text=unique(text,'taxaMaker: IPO_ATIVO ? "0,20%" : "0%",','taxaMaker: "0,20%",','taxa docs');
  text=unique(text,'    texto:\n      IPO_ATIVO\n        ? "Compre no IPO ou envie ordens ao livro de ofertas quando o clube estiver no mercado secundário."\n        : "Envie uma ordem ao livro único e negocie qualquer clube desde o primeiro dia.",','    texto:\n      "Compre e venda diretamente ao sistema no IPO pelo preço da classificação; após as 1.000 cotas emitidas, negocie no livro secundário.",','fluxo docs');
  text=unique(text,'o mercado\n            entre usuários define o preço efetivamente negociado.','durante o IPO define o preço das compras e vendas ao sistema. Após a distribuição\n            de 1.000 cotas, o clube migra automaticamente para o mercado entre participantes.','hero docs');
  text=unique(text,'<strong>Oferta e demanda</strong>\n                <span>formam o mercado</span>','<strong>IPO dinâmico</strong>\n                <span>compra e venda ao sistema</span>','cycle docs');
  text=unique(text,'experiência combina regras esportivas objetivas com um livro de\n            ofertas formado pelas decisões dos usuários.','experiência começa com o IPO dinâmico: compras e vendas diretas ao sistema pelo\n            preço da classificação. O livro de ofertas abre após a emissão inicial de cada clube.','intro docs');
  text=unique(text,'<h3>Usuários negociam entre si</h3>\n              <p>\n                Compradores e vendedores enviam ofertas ao mesmo livro desde o\n                primeiro dia. Uma negociação ocorre quando preços compatíveis\n                se encontram.\n              </p>','<h3>Primeiro IPO, depois secundário</h3>\n              <p>Enquanto o IPO está aberto, o sistema compra e vende pelo preço atual da posição. Após 1.000 cotas emitidas, o clube passa ao livro de ofertas, com liquidez institucional limitada.</p>','concept docs');
  text=unique(text,'<H2>Referência esportiva não é preço de mercado</H2>','<H2>O preço acompanha a posição de cada clube</H2>','price heading');
  text=unique(text,'referência da 20ª posição começa em{" "}','referência da última posição começa em{" "}','price base docs');
  text=unique(text,'<H3>Preço de mercado</H3>\n              <P>\n                É o preço definido pelas ordens de compra e venda disponíveis no\n                livro. Ele pode ficar acima ou abaixo da referência porque\n                reflete expectativas, oferta, demanda e liquidez naquele\n                momento.\n              </P>','<H3>IPO e secundário</H3>\n              <P>\n                No IPO, o sistema compra e vende cotas pelo valor vigente da posição do clube.\n                No secundário, as ofertas de compra e venda podem negociar acima ou abaixo dessa referência.\n              </P>','preco merc docs');
  text=unique(text,'<strong>Referência e negociação podem divergir.</strong>','<strong>O mesmo clube pode mudar de preço durante a partida.</strong>','price example heading');
  text=unique(text,'Um clube pode ter referência de T$ 8,14 e, ainda assim, receber\n                ofertas de compra a T$ 7,90 e ofertas de venda a T$ 8,30. A\n                operação só acontece quando uma ordem encontra outra em preço\n                compatível.','Se um clube sobe uma posição, seu preço de IPO é recalculado pela tabela; se cai,\n                o valor acompanha a queda. Após o IPO, os preços das ordens podem divergir da referência.','price example');
  text=unique(text,'pelo mesmo preço fixo. Não há taxa, tick\n                  ou ordem no livro, e as unidades retornam ao estoque inicial.','pelo preço da posição atual do clube, que pode variar com o campeonato. Não há taxas nem livro durante o IPO,\n                  e as cotas retornam ao estoque. Compras e vendas usam a franquia semanal do Plano Lite.','ipo sell docs');
  text=unique(text,'<H2>O livro de ofertas conecta compradores e vendedores</H2>','<H2>Depois do IPO, o livro conecta compradores e vendedores</H2>','secondary heading');
  text=unique(text,'A TradeSports organiza as ordens, mas não atua como contraparte no\n            mercado secundário. Sem uma oferta compatível do outro lado, não há\n            execução.','No secundário, ordens de usuários convivem com ordens institucionais limitadas para apoiar a liquidez.\n            O preço e a execução dependem das ofertas disponíveis; não existe garantia de saída imediata.','liquidity docs');
  text=unique(text,'<H2>Ordens, prioridade, execução parcial e taxas</H2>','<H2>Franquia Lite, ordens e taxas do secundário</H2>','orders header');
  text=unique(text,'Você informa quantas cotas deseja negociar e o preço limite\n                  que aceita pagar ou receber.','No secundário, você escolhe quantidade e preço limite. No IPO, o preço é o da tabela e cada compra ou venda concluída consome uma ordem da franquia semanal Lite.','orders rule');
  text=unique(text,'A taxa incide sobre o valor efetivamente executado, não sobre a','As compras e vendas no IPO não possuem essas taxas. No secundário, a taxa incide sobre o valor efetivamente executado, não sobre a','fees docs');
  text=unique(text,'O valor exibido na carteira é uma estimativa. A venda efetiva\n            depende da existência de compradores e pode ocorrer por outro preço.','O valor exibido na carteira é uma estimativa. No IPO, a venda ao sistema ocorre pelo preço atual da posição;\n            no secundário, depende de ordens compatíveis e pode acontecer por outro valor.','portfolio docs');
  return text;
}
const patchers={home:patchHome,cadastro:patchCadastro,como:patchComo};
(async()=>{
  const changes=[];
  for(const [rel,type] of files){const dest=path.join(frontend,rel); if(type==='new'){
      if(fs.existsSync(dest))throw new Error('Arquivo novo já existe: '+dest);
      changes.push({dest,rel,old:null,updated:fs.readFileSync(path.join(src,'files/frontend/components/DesafioVisitante.js'),'utf8')});
    }else{if(!fs.existsSync(dest))throw new Error('Arquivo ausente: '+dest);const old=fs.readFileSync(dest,'utf8');const updated=patchers[type](old);if(old===updated)throw new Error('Sem alteração em '+rel);changes.push({dest,rel,old,updated});}
  }
  changes.forEach(c=>console.log(`${c.old==null?'NOVO':'OK  '} frontend/${c.rel} ${crypto.createHash('sha256').update(c.updated).digest('hex').slice(0,12)}`));
  if(modo==='check'){console.log('CHECK APROVADO. 4 arquivos. Nenhuma alteração gravada.');return;}
  const backupDir=path.join(frontend,'_backup_conversao_'+new Date().toISOString().replace(/[:.]/g,'-'));
  fs.mkdirSync(backupDir,{recursive:true});
  for(const c of changes){if(c.old!=null){let target=path.join(backupDir,c.rel);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,c.old);}}
  for(const c of changes){fs.mkdirSync(path.dirname(c.dest),{recursive:true});fs.writeFileSync(c.dest,c.updated);}
  console.log('APLICADO: 4 arquivos frontend. Backup: '+backupDir);console.log('Backend e MongoDB não foram modificados.');
})().catch(e=>{console.error('ERRO:',e.message);process.exitCode=1;});
