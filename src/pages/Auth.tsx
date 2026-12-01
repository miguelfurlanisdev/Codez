import { FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
export default function Auth({ modo }: { modo: 'login' | 'cadastro' | 'recuperar' }) {
  const [email, setEmail] = useState(''); const [senha, setSenha] = useState('')
  const [nome, setNome] = useState(''); const [msg, setMsg] = useState(''); const nav = useNavigate()
  async function enviar(e: FormEvent) {
    e.preventDefault(); setMsg('')
    if (modo === 'recuperar') {
      const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: location.origin + '/login' })
      return setMsg(error ? error.message : 'Enviamos um link para o seu e-mail.')
    }
    if (modo === 'cadastro') {
      const { data, error } = await supabase.auth.signUp({ email, password: senha })
      if (error) return setMsg(error.message)
      if (data.session && data.user) await supabase.from('profiles').update({ display_name: nome || 'Aluno' }).eq('id', data.user.id)
      return data.session ? nav('/dashboard') : setMsg('Confirme o e-mail para entrar.')
    }
    const { error } = await supabase.auth.signInWithPassword({ email, password: senha })
    error ? setMsg('E-mail ou senha incorretos.') : nav('/dashboard')
  }
  return <main className="wrap"><form className="card form" onSubmit={enviar}>
    <h2>{modo === 'login' ? 'Entrar' : modo === 'cadastro' ? 'Criar conta' : 'Recuperar senha'}</h2>
    {modo === 'cadastro' && <label>Nome de exibição<input value={nome} onChange={e => setNome(e.target.value)} required /></label>}
    <label>E-mail<input type="email" value={email} onChange={e => setEmail(e.target.value)} required /></label>
    {modo !== 'recuperar' && <label>Senha<input type="password" minLength={6} value={senha} onChange={e => setSenha(e.target.value)} required /></label>}
    <button className="btn">{modo === 'login' ? 'Entrar' : modo === 'cadastro' ? 'Criar conta' : 'Enviar link'}</button>
    <p role="status">{msg}</p>
    {modo === 'login' && <span><Link to="/recuperar">Esqueci a senha</Link> · <Link to="/cadastro">Criar conta</Link></span>}
  </form></main>
}
