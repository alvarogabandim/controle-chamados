// Confere que todo texto digitado pelo usuário é escapado antes de ir para a tela (proteção contra XSS).
// Roda com: node testes/teste-seguranca.js  (sem dependências)
const fs = require('fs');
const assert = require('assert');
const html = fs.readFileSync(__dirname + '/../index.html', 'utf8');

// 1) A função esc() existe e escapa os caracteres perigosos
const fonte = html.match(/function esc\(texto\) \{[\s\S]*?\n  \}/);
assert.ok(fonte, 'função esc() não encontrada no index.html');
const esc = new Function(fonte[0] + '; return esc;')();
assert.strictEqual(esc('<img src=x onerror=alert(1)>'), '&lt;img src=x onerror=alert(1)&gt;');
assert.strictEqual(esc(`"aspas" e 'apóstrofo' & <b>`), '&quot;aspas&quot; e &#39;apóstrofo&#39; &amp; &lt;b&gt;');
assert.strictEqual(esc(null), '');

// 2) Na montagem da tabela, nenhum campo do chamado vai para o HTML sem passar por esc()
const tabela = html.match(/linha\.innerHTML = `([\s\S]*?)`;/);
assert.ok(tabela, 'template da tabela não encontrado');
const semEscape = [...tabela[1].matchAll(/\$\{([^}]*item\.[^}]*)\}/g)]
  .map(m => m[1])
  .filter(expr => !/esc\(|escaparAtributo\(|formatarData\(|\bst\b/.test(expr));
assert.deepStrictEqual(semEscape, [], 'campos sem escape: ' + semEscape.join(', '));

console.log('Segurança ok: entrada do usuário escapada em todos os campos da tabela.');
