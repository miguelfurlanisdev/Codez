export type Mission = {
  id: string; trilha: 'HTML' | 'CSS' | 'JavaScript'; titulo: string; objetivo: string; xp: number
  inicial: { html: string; css: string; js: string }
  teste: string // roda DENTRO do iframe isolado; deve retornar true se o aluno acertou
  dica: string
}
export const missions: Mission[] = [
  { id: 'html-1', trilha: 'HTML', titulo: 'Construa sua primeira página', xp: 50,
    objetivo: 'Adicione um título (h1), um texto (p) e um botão (button), todos com texto.',
    inicial: { html: '<!-- complete aqui -->\n', css: '', js: '' },
    teste: "return ['h1','p','button'].every(t=>(document.querySelector(t)?.textContent||'').trim().length>0)",
    dica: 'Exemplo: <h1>Olá</h1>' },
  { id: 'css-1', trilha: 'CSS', titulo: 'Dê vida à interface', xp: 60,
    objetivo: 'Deixe o título azul (#0000ff) e o botão com cantos arredondados (border-radius maior que 8px).',
    inicial: { html: '<h1>Meu site</h1>\n<button>Entrar</button>', css: '/* estilize aqui */\n', js: '' },
    teste: "const h=getComputedStyle(document.querySelector('h1')).color,b=parseFloat(getComputedStyle(document.querySelector('button')).borderRadius);return h==='rgb(0, 0, 255)'&&b>8",
    dica: 'h1 { color: #0000ff; }' },
  { id: 'js-1', trilha: 'JavaScript', titulo: 'Faça o botão funcionar', xp: 80,
    objetivo: 'Ao clicar no botão, o parágrafo #saida deve mostrar o texto "Funcionou!".',
    inicial: { html: '<button id="btn">Clique</button>\n<p id="saida"></p>', css: '', js: '// use addEventListener\n' },
    teste: "document.getElementById('btn').click();return document.getElementById('saida').textContent.trim()==='Funcionou!'",
    dica: "btn.addEventListener('click', () => { ... })" },
]
