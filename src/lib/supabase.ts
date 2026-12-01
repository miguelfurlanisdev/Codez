import { createClient } from '@supabase/supabase-js'
// Só a chave pública (anon) vai para o navegador; a segurança vem das políticas RLS.
// Sem .env, usa valores de mentira só para o site abrir (login não funcionará).
export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL || 'https://exemplo.supabase.co',
  import.meta.env.VITE_SUPABASE_ANON_KEY || 'sem-chave')
