-- Rode no SQL Editor do Supabase.
create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  display_name text not null default 'Aluno',
  created_at timestamptz default now()
);
-- uma linha por missão concluída (o XP é calculado a partir daqui)
create table public.progress (
  user_id uuid references auth.users on delete cascade,
  mission_id text not null,
  attempts int not null default 1,
  completed_at timestamptz default now(),
  primary key (user_id, mission_id)
);
alter table public.profiles enable row level security;
alter table public.progress enable row level security;
-- cada usuário só enxerga e altera os próprios dados
create policy "perfil: dono" on public.profiles for all using (auth.uid()=id) with check (auth.uid()=id);
create policy "progresso: dono" on public.progress for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
-- cria o perfil automaticamente no cadastro
create function public.novo_usuario() returns trigger language plpgsql security definer as $$
begin insert into public.profiles(id) values (new.id); return new; end $$;
create trigger ao_cadastrar after insert on auth.users for each row execute function public.novo_usuario();
