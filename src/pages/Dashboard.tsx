import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { missions } from '../data/missions'
export default function Dashboard() {
  const [feitas, setFeitas] = useState<string[] | null>(null); const [nome, setNome] = useState('')
  useEffect(() => {
    supabase.from('progress').select('mission_id').then(({ data }) => setFeitas((data ?? []).map(r => r.mission_id)))
    supabase.from('profiles').select('display_name').single().then(({ data }) => setNome(data?.display_name ?? ''))
  }, [])
  if (!feitas) return <p className="wrap">Carregando…</p>
  // XP calculado a partir das missões concluídas
  const xp = missions.filter(m => feitas.includes(m.id)).reduce((s, m) => s + m.xp, 0)
  const proxima = missions.find(m => !feitas.includes(m.id))
  return <main className="wrap">
    <h2>Olá, {nome}!</h2>
    <p className="sub">XP: {xp} · Nível {1 + Math.floor(xp / 100)} · {feitas.length}/{missions.length} missões</p>
    {proxima ? <Link className="btn" to={`/missao/${proxima.id}`}>Continuar: {proxima.titulo}</Link> : <p>Você concluiu todas as missões disponíveis!</p>}
    <div className="grid">{missions.map(m => <Link key={m.id} to={`/missao/${m.id}`} className="card">
      <span className={'tag' + (feitas.includes(m.id) ? ' on' : '')}>{feitas.includes(m.id) ? 'Concluída' : m.trilha}</span>
      <h3>{m.titulo}</h3><p>+{m.xp} XP</p></Link>)}</div>
    <p className="sub">C#, Python, Java e SQL: ainda não disponíveis.</p>
  </main>
}
