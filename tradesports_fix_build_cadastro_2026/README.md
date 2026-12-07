# TradeSports — correção do build Vercel (cadastro.js)

**Causa confirmada:** `./pages/cadastro.js: Error: Unknown property: L` durante o build Babel de Next.js. O arquivo de cadastro simplificado usa a classe Unicode `/^[\\p{L}\\p{N}._-]{3,32}$/u`, que não é suportada pela etapa de transformação atual.

O patch troca SOMENTE essa validação por `/^[A-Za-zÀ-ÖØ-öø-ÿ0-9._-]{3,32}$/`, aceitando letras latinas com acentos comuns em português, números e `._-`, sem espaços, de 3 a 32 caracteres. Letras de outros alfabetos não serão aceitas; ampliação de idiomas deve ser planejada separadamente.

## Aplicação pelo CMD / VS Code

1. Extraia a pasta `tradesports_fix_build_cadastro_2026` dentro de `backend`.
2. Na pasta `backend`, execute:

```cmd
node tradesports_fix_build_cadastro_2026\tests\test_fix.js
node tradesports_fix_build_cadastro_2026\aplicar_fix.js --frontend ./frontend --check
node tradesports_fix_build_cadastro_2026\aplicar_fix.js --frontend ./frontend --apply
```

3. Depois, rode o build real:

```cmd
cd frontend
npm run build
```

4. Somente se o build terminar com sucesso, publique o `pages/cadastro.js` modificado no repositório frontend e verifique o deploy Vercel.

O aplicador cria um backup ao aplicar; não toca nos arquivos do backend, MongoDB, IPO, home ou documentação.

Caso o `--check` falhe por âncora ausente, não force a execução: significa que o arquivo já mudou ou é de outra versão.

**Limite da validação:** testes unitários locais não substituem o build completo Next.js. O comando `npm run build` é a aprovação para o deploy.
