# TradeSports — Conversão da página inicial + cadastro enxuto + Como funciona

Pacote Node.js para aplicar SOMENTE no frontend `gabrielvieira600-GH/TradeSports-Frontend-OK`. Preparado conforme a branch `main` analisada em 07/12/2026.

## Objetivo

- Fazer a home vender a experiência como jogo gratuito de estratégia esportiva.
- Apresentar um **desafio interativo ilustrativo**, sem exigir login e sem negociar de verdade.
- Reduzir o formulário de cadastro a 4 dados: nome, e-mail, nome de jogador, senha.
- Manter os quatro documentos jurídicos acessíveis e a confirmação explícita de aceite, preservando o payload de versões 1.0 esperado no backend.
- Atualizar o texto de `como-funciona` para **IPO dinâmico por clube**, preço móvel conforme classificação, compra e venda ao sistema, franquia Lite e transição para o secundário.

## Como executar no seu VS Code

Sua estrutura observada anteriormente:

    C:\Users\gvdea\bolsa-futebol\backend\
      frontend\               <- repositório completo da Vercel
      tradesports_conversao_v1\ <- esta pasta extraída do ZIP

No terminal da pasta `backend`:

    node tradesports_conversao_v1/aplicar_patch.js --frontend ./frontend --check
    node tradesports_conversao_v1/aplicar_patch.js --frontend ./frontend --apply

O aplicador faz alterações apenas após a verificação integral dos **quatro arquivos** e grava backup da versão original em `frontend/_backup_conversao_<timestamp>/`.

## Testes antes de publicar

    node tradesports_conversao_v1/tests/test_patch.js
    cd frontend
    npm run build

Se `npm run build` falhar, NÃO publique, mesmo que o `--check` tenha passado. O teste automatizado é de transformação/parse e não substitui a compilação Next.js do repositório completo.

Faça testes manuais em homologação:

1. Home abre no celular; escolha três clubes e simule subida/queda (preços apenas ilustrativos).
2. Botões levam a `/cadastro`.
3. Cadastro vazio e senha fraca são rejeitados corretamente.
4. Todos os quatro documentos jurídicos abrem, o checkbox é obrigatório e os links permanecem acessíveis.
5. Cadastro válido com nome, e-mail, usuário e senha recebe HTTP 201/202, cria 1 conta e gera o e-mail de verificação.
6. Conta não verificada não consegue operar; verifique também reenvio, duplicidade de usuário/e-mail, confirmação por link e login.
7. Página `/como-funciona` explica IPO com preço variando conforme a tabela e secundário quando as 1.000 cotas estiverem distribuídas.
8. Teste no mobile com Safari e Android, especialmente foco/teclado, checkbox e scroll dos documentos.

## O que NÃO foi modificado

- Backend, MongoDB, coleções, conta/ledger, stocks, preço real, regras de negociação e API esportiva.
- A verificação de e-mail **continua obrigatória**.
- Social login **não é ativado**. Ele depende de credenciais e segurança adicionais (ver `docs/LOGIN_SOCIAL.md`).

## Avisos importantes

A regra de preço no desafio inicial é **fictícia** e explicitamente sinalizada, assim como o uso de T$; não confundir com preços reais. Esta revisão não garante conversão em cadastros. É recomendável medir views de `/cadastro`, início, erros de validação, cadastros concluídos e primeira negociação.

O cadastro usa uma única confirmação explícita dos quatro documentos, com cada documento disponível individualmente. Recomenda-se validar o texto jurídico e a forma de consentimento com o responsável jurídico antes da publicação. Não interpretar ciência da Política de Privacidade como consentimento genérico de tratamento de dados.

Se as versões jurídicas forem alteradas no backend, sincronize as constantes do frontend. O cadastro não deve enviar versões diferentes das exigidas pela API.
