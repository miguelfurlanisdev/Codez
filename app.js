/* ===== CODEVERSE: lógica do site (sem bibliotecas) ===== */
const $ = s => document.querySelector(s);
const CHAVE = 'codeverse-v1';

/* --- progresso salvo no navegador (localStorage) --- */
let save = { feitas: {}, rascunhos: {}, tema: 'escuro' };
try { save = Object.assign(save, JSON.parse(localStorage.getItem(CHAVE) || '{}')); } catch (e) {}
const gravar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(save)); } catch (e) {} };
const xpTotal = () => MISSOES.filter(m => save.feitas[m.id]).reduce((s, m) => s + m.xp, 0);
const nivel = () => 1 + Math.floor(xpTotal() / 100);
function atualizaChip() { $('#chip').textContent = `Nível ${nivel()} · ${xpTotal()} XP`; }

/* --- tema --- */
document.documentElement.dataset.tema = save.tema;
$('#tema').onclick = () => {
  save.tema = save.tema === 'claro' ? 'escuro' : 'claro';
  document.documentElement.dataset.tema = save.tema; gravar();
};

/* --- reflexo dos botões: segue o mouse e o toque --- */
function reflexo(e) {
  const b = e.target.closest('.btn'); if (!b) return;
  const r = b.getBoundingClientRect();
  b.style.setProperty('--mx', (e.clientX - r.left) + 'px');
  b.style.setProperty('--my', (e.clientY - r.top) + 'px');
}
document.addEventListener('pointermove', reflexo);
document.addEventListener('pointerdown', reflexo);

/* --- demonstração digitada da página inicial --- */
const DEMO = `/* dê vida ao botão */
button {
  background: linear-gradient(90deg,#7c3aed,#22d3ee);
  border-radius: 999px;
  padding: 14px 32px;
}`;
function aplicaDemo() {
  const b = $('#demoBtn');
  b.style.background = 'linear-gradient(90deg,#7c3aed,#22d3ee)';
  b.style.borderRadius = '999px'; b.style.padding = '14px 32px';
}
if (matchMedia('(prefers-reduced-motion: reduce)').matches) { $('#demo').textContent = DEMO; aplicaDemo(); }
else { let i = 0; const t = setInterval(() => { $('#demo').textContent = DEMO.slice(0, ++i); if (i >= DEMO.length) { clearInterval(t); aplicaDemo(); } }, 30); }

/* --- escolhe a tela pelo endereço (#/, #/academia, #/missao/id) --- */
function rota() {
  const [, tela, id] = location.hash.split('/');
  $('#v-home').hidden = !!tela;
  $('#v-academia').hidden = tela !== 'academia';
  $('#v-missao').hidden = tela !== 'missao';
  if (tela === 'academia') montaAcademia();
  if (tela === 'missao') abreMissao(id);
  window.scrollTo(0, 0);
}
addEventListener('hashchange', rota);

/* --- tela Academia: trilhas com missões que desbloqueiam em sequência --- */
const liberada = m => {
  const lista = MISSOES.filter(x => x.trilha === m.trilha);
  const i = lista.indexOf(m);
  return i === 0 || save.feitas[lista[i - 1].id];
};
function montaAcademia() {
  let h = '<h2 style="margin-top:32px">Academia</h2><p class="sub">Conclua uma missão para liberar a próxima.</p>';
  TRILHAS.forEach(t => {
    const lista = MISSOES.filter(m => m.trilha === t);
    const ok = lista.filter(m => save.feitas[m.id]).length;
    h += `<div class="trilha"><header><h3>${t}</h3><span class="tag">${ok}/${lista.length} missões</span></header>
      <div class="progresso"><i style="width:${ok / lista.length * 100}%"></i></div>`;
    lista.forEach(m => {
      const lib = liberada(m);
      const marca = save.feitas[m.id] ? '<span class="feito">✔ +' + m.xp + ' XP</span>' : lib ? '+' + m.xp + ' XP' : '🔒 bloqueada';
      h += lib ? `<a class="m" href="#/missao/${m.id}"><span>${m.titulo}</span><span>${marca}</span></a>`
               : `<div class="m trava"><span>${m.titulo}</span><span>${marca}</span></div>`;
    });
    h += '</div>';
  });
  h += '<div class="trilha"><h3>Em breve</h3><p class="sub">C#, Python, Java e SQL ainda não estão disponíveis.</p></div>';
  $('#v-academia').innerHTML = h;
}

/* --- tela Missão: editor + prévia + correção --- */
let m, aba = 'html', codigo, bloqueado;
function pagina(c, teste) {
  // a página do aluno roda isolada (iframe sandbox). O teste avisa o resultado por postMessage.
  let s = '<script>window.onerror=function(e){window.__e=e}<\/script><style>body{font-family:system-ui;padding:12px}' + c.css + '</style>' + c.html + '<script>' + c.js + '<\/script>';
  if (teste) s += '<script>try{if(window.__e)throw window.__e;var r=(new Function(' + JSON.stringify(teste) + '))();parent.postMessage({cv:1,ok:!!r},"*")}catch(e){parent.postMessage({cv:1,ok:false,erro:String(e)},"*")}<\/script>';
  return s;
}
function abreMissao(id) {
  m = MISSOES.find(x => x.id === id);
  if (!m || !liberada(m)) { location.hash = '#/academia'; return; }
  codigo = Object.assign({}, m.inicial, save.rascunhos[m.id] || {});
  aba = 'html';
  $('#m-titulo').textContent = m.titulo;
  $('#m-obj').textContent = 'Objetivo: ' + m.objetivo;
  $('#m-conceito').textContent = m.conceito;
  ['#msg'].forEach(s => { $(s).textContent = ''; $(s).className = ''; });
  $('#dicaTxt').hidden = true; $('#expl').hidden = true;
  // começa na aba que tem código para o aluno mexer
  aba = m.trilha === 'CSS' ? 'css' : m.trilha === 'JavaScript' ? 'js' : 'html';
  mostraAba(); atualizaPrevia();
}
function mostraAba() {
  document.querySelectorAll('.tabs button').forEach(b => b.classList.toggle('on', b.dataset.aba === aba));
  $('#ed').value = codigo[aba];
}
const atualizaPrevia = () => { $('#pv').srcdoc = pagina(codigo); };
document.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { aba = b.dataset.aba; mostraAba(); });
$('#ed').addEventListener('input', e => {
  codigo[aba] = e.target.value;
  save.rascunhos[m.id] = codigo; gravar();   // salvamento automático
  clearTimeout(bloqueado); bloqueado = setTimeout(atualizaPrevia, 300);
});
// Tab insere espaços no editor em vez de mudar o foco
$('#ed').addEventListener('keydown', e => {
  if (e.key !== 'Tab') return; e.preventDefault();
  const t = e.target, p = t.selectionStart;
  t.setRangeText('  ', p, t.selectionEnd, 'end'); t.dispatchEvent(new Event('input'));
});
$('#ver').onclick = () => { $('#msg').textContent = 'Verificando…'; $('#msg').className = ''; $('#pv').srcdoc = pagina(codigo, m.teste); };
$('#rst').onclick = () => { codigo = Object.assign({}, m.inicial); delete save.rascunhos[m.id]; gravar(); mostraAba(); atualizaPrevia(); $('#msg').textContent = ''; };
$('#dica').onclick = () => { $('#dicaTxt').hidden = false; $('#dicaTxt').textContent = 'Dica: ' + m.dica; };

/* resultado do teste (vindo do iframe) */
addEventListener('message', e => {
  if (!e.data || !e.data.cv || !m) return;
  const msg = $('#msg');
  if (!e.data.ok) {
    msg.className = 'ruim';
    msg.textContent = e.data.erro ? 'Há um erro no seu código: ' + e.data.erro : 'Ainda não está certo. Releia o objetivo e tente de novo.';
    return;
  }
  const primeira = !save.feitas[m.id];
  save.feitas[m.id] = true; gravar(); atualizaChip();
  msg.className = 'bom';
  msg.textContent = primeira ? `Missão concluída! +${m.xp} XP` : 'Correto! (missão já concluída antes)';
  const lista = MISSOES.filter(x => x.trilha === m.trilha), prox = lista[lista.indexOf(m) + 1];
  $('#expl').hidden = false;
  $('#expl').innerHTML = `<b>Por que funciona:</b> ${m.explicacao}<div class="row">` +
    (prox ? `<a class="btn" href="#/missao/${prox.id}">Próxima missão</a>` : '') +
    `<a class="btn alt" href="#/academia">Academia</a></div>`;
});

atualizaChip(); rota();
