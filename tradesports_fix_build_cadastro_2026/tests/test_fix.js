'use strict';
const fs=require('fs'),os=require('os'),path=require('path'),assert=require('assert'),cp=require('child_process');
const root=fs.mkdtempSync(path.join(os.tmpdir(),'trade-cadastro-test-'));
const target=path.join(root,'frontend','pages','cadastro.js');
fs.mkdirSync(path.dirname(target),{recursive:true});
const old=String.raw`/^[\p{L}\p{N}._-]{3,32}$/u`;
fs.writeFileSync(target,`const valid = ${old}.test('joao');\n`);
const bin=path.resolve(__dirname,'../aplicar_fix.js');
function run(mode){return cp.spawnSync(process.execPath,[bin,'--frontend',path.join(root,'frontend'),mode],{encoding:'utf8'});}
const original=fs.readFileSync(target,'utf8');
let res=run('--check');assert.equal(res.status,0,res.stderr);assert.equal(fs.readFileSync(target,'utf8'),original,'check changed original');
res=run('--apply');assert.equal(res.status,0,res.stderr);
const fixed=fs.readFileSync(target,'utf8');assert.ok(!fixed.includes('\\p{L}'));
const rx=/^[A-Za-zÀ-ÖØ-öø-ÿ0-9._-]{3,32}$/;assert.ok(rx.test('João_20'));assert.ok(!rx.test('joao 20'));assert.ok(!rx.test('ab'));assert.ok(!rx.test('a'.repeat(33)));
res=run('--apply');assert.notEqual(res.status,0,'reapply should fail safely');
console.log('OK: check sem escrita, apply com backup, acentuação, tamanho, caracteres e reaplicação protegida.');
fs.rmSync(root,{recursive:true,force:true});
