import { createRoot } from 'react-dom/client'
import { HashRouter, Routes, Route, Link, useNavigate } from 'react-router-dom'
import { AuthProvider, Privada, useAuth } from './auth'
import { supabase } from './lib/supabase'
import Home from './pages/Home'
import Auth from './pages/Auth'
import Dashboard from './pages/Dashboard'
import Mission from './pages/Mission'
import './styles.css'
function Nav() {
  const { session } = useAuth(); const nav = useNavigate()
  return <header><nav className="wrap">
    <Link to="/" className="logo">CODE<i>VERSE</i></Link>
    {session ? <>
      <Link to="/dashboard">Painel</Link>
      <button className="btn sm" onClick={async () => { await supabase.auth.signOut(); nav('/') }}>Sair</button>
    </> : <><Link to="/login">Entrar</Link><Link className="btn sm" to="/cadastro">Criar conta</Link></>}
  </nav></header>
}
createRoot(document.getElementById('root')!).render(
  <HashRouter><AuthProvider><Nav /><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/login" element={<Auth modo="login" />} />
    <Route path="/cadastro" element={<Auth modo="cadastro" />} />
    <Route path="/recuperar" element={<Auth modo="recuperar" />} />
    {/* nesta versão /academia usa o mesmo catálogo do painel */}
    <Route path="/dashboard" element={<Privada><Dashboard /></Privada>} />
    <Route path="/academia" element={<Privada><Dashboard /></Privada>} />
    <Route path="/missao/:id" element={<Privada><Mission /></Privada>} />
  </Routes></AuthProvider></HashRouter>)
