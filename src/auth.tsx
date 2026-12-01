import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import type { Session } from '@supabase/supabase-js'
import { Navigate } from 'react-router-dom'
import { supabase } from './lib/supabase'
const Ctx = createContext<{ session: Session | null; loading: boolean }>({ session: null, loading: true })
export const useAuth = () => useContext(Ctx)
export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setLoading(false) })
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => data.subscription.unsubscribe()
  }, [])
  return <Ctx.Provider value={{ session, loading }}>{children}</Ctx.Provider>
}
// protege rotas privadas
export function Privada({ children }: { children: ReactNode }) {
  const { session, loading } = useAuth()
  if (loading) return <p className="wrap">Carregando…</p>
  return session ? <>{children}</> : <Navigate to="/login" replace />
}
