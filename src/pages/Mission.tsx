import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { missions } from '../data/missions'
type Aba = 'html' | 'css' | 'js'
// monta a página do aluno; o teste roda DENTRO do iframe (sandbox, sem acesso ao site)
const doc = (h: string, c: string, j: string, teste?: string) =>
  `<style>${c}</style>${h}<script>${j}<\/script>` +
  (teste ? `<script>try{var r=(new Function(${JSON.stringify(teste)}))();parent.postMessage({cv:true,ok:!!r},'*')}catch(e){parent.postMessage({cv:true,ok:false,erro:String(e)},'*')}<\/script>` : '')
export default function Mission() {
  const { id } = useParams(); const m = missions.find(x => x.id === id)
  const [code, setCode] = useState(m?.inicial); const [aba, setAba] = useState<Aba>('html')
  const [preview, setPreview] = useState(''); const [msg, setMsg] = useState(''); const [dica, setDica] = useState(false)
  const tentativas = useRef(1)
  useEffect(() => { if (m) { setCode(m.inicial); setMsg(''); tentativas.current = 1 } }, [id])
  useEffect(() => { if (code) setPreview(doc(code.html, code.css, code.js)) }, [code])
  useEffect(() => {
    const ouvir = async (e: MessageEvent) => {
      if (!e.data?.cv || !m) return
      if (!e.data.ok) { tentativas.current++; return setMsg(e.data.erro ? 'Erro no seu código: ' + e.data.erro : 'Ainda não. Releia o objetivo e tente de novo.') }
      const { data: u } = await supabase.auth.getUser()
      const { error } = await supabase.from('progress').upsert({ user_id: u.user!.id, mission_id: m.id, attempts: tentativas.current })
      setMsg(error ? 'Acertou, mas não consegui salvar: ' + error.message : `Missão concluída! +${m.xp} XP salvos na sua conta.`)
    }
    window.addEventListener('message', ouvir); return () => window.removeEventListener('message', ouvir)
  }, [m])
  if (!m || !code) return <p className="wrap">Missão não encontrada.</p>
  return <main className="wrap">
    <h2>{m.titulo}</h2><p className="sub">Objetivo: {m.objetivo}</p>
    <div className="play">
      <div className="win">
        <div className="tabs">{(['html', 'css', 'js'] as Aba[]).map(a => <button key={a} className={a === aba ? 'on' : ''} onClick={() => setAba(a)}>{a}</button>)}</div>
        <textarea spellCheck={false} aria-label={`Editor ${aba}`} value={code[aba]} onChange={e => setCode({ ...code, [aba]: e.target.value })} />
      </div>
      <div className="win"><iframe title="Resultado" sandbox="allow-scripts" srcDoc={preview} /></div>
    </div>
    <div className="row">
      <button className="btn" onClick={() => setPreview(doc(code.html, code.css, code.js, m.teste))}>Verificar resposta</button>
      <button className="btn alt" onClick={() => { setCode(m.inicial); setMsg('') }}>Reiniciar</button>
      <button className="btn alt" onClick={() => setDica(!dica)}>Dica</button>
    </div>
    {dica && <p className="sub">Dica: {m.dica}</p>}<p role="status">{msg}</p>
  </main>
}
