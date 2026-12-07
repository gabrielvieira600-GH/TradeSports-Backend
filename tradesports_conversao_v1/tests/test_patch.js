'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const cp = require('child_process');
const assert = require('assert');
const ts = require('/opt/nvm/versions/node/v22.16.0/lib/node_modules/typescript');
const root = path.resolve(__dirname, '..');
const script = fs.readFileSync(path.join(root, 'aplicar_patch.js'), 'utf8');
const ast = ts.createSourceFile('patch.js', script, ts.ScriptTarget.ESNext, true);
const seen = { patchHome: [], patchComo: [] };
function visit(node, fn) {
  if (ts.isCallExpression(node) && node.expression.getText(ast) === 'unique' && node.arguments.length >= 3 && ts.isStringLiteral(node.arguments[1])) {
    if (seen[fn]) seen[fn].push(node.arguments[1].text);
  }
  ts.forEachChild(node, child => visit(child, fn));
}
for (const stmt of ast.statements) {
  if (ts.isFunctionDeclaration(stmt) && seen[stmt.name?.text]) visit(stmt.body, stmt.name.text);
}
assert(seen.patchHome.length >= 10 && seen.patchComo.length >= 14, 'Needles ausentes');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'tradesports-conversao-'));
function write(rel, data) { const dest = path.join(tmp, rel); fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,data); }
write('pages/index.js', seen.patchHome.join('\n---- fixture ----\n'));
write('pages/como-funciona.js', seen.patchComo.join('\n---- fixture ----\n'));
write('pages/cadastro.js', 'import X from "x";\nexport default function Cadastro() { return null; }\nfunction LegalModal({ title, text, onClose, onAccept }) { return null; }\n');
const cmd = (flag) => cp.execFileSync('node', [path.join(root,'aplicar_patch.js'), '--frontend', tmp, flag], { encoding:'utf8' });
assert(cmd('--check').includes('CHECK APROVADO'));
assert(!fs.existsSync(path.join(tmp,'components/DesafioVisitante.js')),'check gravou arquivo');
assert(cmd('--apply').includes('APLICADO'));
const home = fs.readFileSync(path.join(tmp,'pages/index.js'),'utf8');
const como = fs.readFileSync(path.join(tmp,'pages/como-funciona.js'),'utf8');
const cadastro = fs.readFileSync(path.join(tmp,'pages/cadastro.js'),'utf8');
assert(home.includes('<DesafioVisitante />'));
assert(como.includes('const IPO_ATIVO = true;'));
assert(como.includes('Franquia Lite'));
assert(cadastro.includes('nomeUsuario: form.nomeUsuario.trim()') && !cadastro.includes('cpf: form.cpf'));
assert(fs.existsSync(path.join(tmp,'components/DesafioVisitante.js')));
for(const file of ['pages/cadastro.js','components/DesafioVisitante.js']){
 const code=fs.readFileSync(path.join(tmp,file),'utf8');const tree=ts.createSourceFile(file,code,ts.ScriptTarget.ESNext,true,ts.ScriptKind.JSX);
 assert.strictEqual(tree.parseDiagnostics.length,0,file+': '+tree.parseDiagnostics.map(x=>x.messageText).join(';'));
}
assert(fs.readdirSync(tmp).some(n=>n.startsWith('_backup_conversao_')));
fs.rmSync(tmp,{recursive:true,force:true});
console.log('OK: check sem escrita, apply com backup, 4 arquivos, validações de JSX, cadastro simplificado e documentação IPO.');
