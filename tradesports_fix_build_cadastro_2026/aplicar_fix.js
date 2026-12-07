'use strict';
// Fix direcionado ao erro Babel "Unknown property: L" no cadastro.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const args = process.argv.slice(2);
const check = args.includes('--check');
const apply = args.includes('--apply');
if (check === apply) {
  console.error('Uso: node aplicar_fix.js --frontend ./frontend --check|--apply');
  process.exit(2);
}
const pos = args.indexOf('--frontend');
const dir = path.resolve(pos >= 0 && args[pos+1] ? args[pos+1] : './frontend');
const filename = path.join(dir, 'pages', 'cadastro.js');
if (!fs.existsSync(filename)) {console.error('ERRO: não encontrei '+filename);process.exit(1);}
const original = fs.readFileSync(filename, 'utf8');
// Comparação literal, sem usar regex Unicode na ferramenta de patch.
const old = String.raw`/^[\p{L}\p{N}._-]{3,32}$/u`;
const replacement = String.raw`/^[A-Za-zÀ-ÖØ-öø-ÿ0-9._-]{3,32}$/`;
const count = original.split(old).length - 1;
if (count !== 1) {
  console.error(`ERRO: trecho esperado aparece ${count} vez(es). Nenhum arquivo modificado.`);
  process.exit(1);
}
const updated = original.replace(old,replacement);
if (updated.includes('\\p{L}') || updated.includes('\\p{N}')) {
  console.error('ERRO: ainda existe uma propriedade Unicode escapada no arquivo.');process.exit(1);
}
const sha = s=>crypto.createHash('sha256').update(s).digest('hex').slice(0,12);
if (check) {
  console.log('CHECK APROVADO: pages/cadastro.js');
  console.log('SHA-256 original:',sha(original),'→ novo:',sha(updated));
  console.log('Nenhum arquivo alterado.');
  process.exit(0);
}
const backup = `${filename}.backup-${new Date().toISOString().replace(/[:.]/g,'-')}`;
fs.copyFileSync(filename,backup);
fs.writeFileSync(filename,updated,'utf8');
console.log('CORRIGIDO:',filename);
console.log('BACKUP:',backup);
console.log('Próximo passo: cd frontend && npm run build');
