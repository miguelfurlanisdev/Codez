# CODEVERSE

Plataforma para aprender programação jogando (React + TypeScript + Vite + Supabase).

## Ver o site no GitHub
1. Crie um repositório no GitHub e envie estes arquivos (branch `main`).
2. Em Settings > Pages, escolha Source: **GitHub Actions**.
3. Em Settings > Secrets and variables > Actions, crie `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` (só a chave anon, nunca a service_role).
4. Faça um push. O site abre em `https://SEU-USUARIO.github.io/NOME-DO-REPO/`.
Sem os secrets o site abre, mas login e progresso não funcionam.
A landing estática da Fase 1 fica em `.../NOME-DO-REPO/landing-fase1.html`.

## Rodar localmente
1. No Supabase, rode `supabase/schema.sql` no SQL Editor.
2. `cp .env.example .env` e preencha.
3. `npm install` e `npm run dev`.

## Ainda não implementado
Ranking, conquistas, ajuda em níveis, revisões, projetos salvos, perfil com avatar, `/laboratorio`, executores de C#/Python/Java/SQL.
