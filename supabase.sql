create table public.perfis (id uuid primary key references auth.users(id) on delete cascade, nome text not null, usuario text unique not null, bio text default '', foto text default '', cursos_progresso jsonb default '{}'::jsonb, anotacoes jsonb default '{}'::jsonb, devocional_lidos jsonb default '[]'::jsonb, desafio_recorde jsonb default '{}'::jsonb, criado_em timestamptz default now());
create table public.publicacoes (id uuid primary key default gen_random_uuid(), autor_id uuid not null references public.perfis(id) on delete cascade, texto text not null check (char_length(texto) <= 2000), criado_em timestamptz default now());
create table public.cursos (id uuid primary key default gen_random_uuid(), autor_id uuid not null references public.perfis(id) on delete cascade, titulo text not null check (char_length(titulo) <= 120), descricao text default '', aulas jsonb not null default '[]'::jsonb, criado_em timestamptz default now());
alter table public.perfis enable row level security;
alter table public.publicacoes enable row level security;
alter table public.cursos enable row level security;
create policy "perfis visiveis" on public.perfis for select using (true);
create policy "publicacoes visiveis" on public.publicacoes for select using (true);
create policy "cursos visiveis" on public.cursos for select using (true);
create policy "criar meu perfil" on public.perfis for insert with check (auth.uid() = id);
create policy "editar meu perfil" on public.perfis for update using (auth.uid() = id);
create policy "excluir meu perfil" on public.perfis for delete using (auth.uid() = id);
create policy "publicar como eu" on public.publicacoes for insert with check (auth.uid() = autor_id);
create policy "excluir minha publicacao" on public.publicacoes for delete using (auth.uid() = autor_id);
create policy "publicar meu curso" on public.cursos for insert with check (auth.uid() = autor_id);
create policy "editar meu curso" on public.cursos for update using (auth.uid() = autor_id);
create policy "excluir meu curso" on public.cursos for delete using (auth.uid() = autor_id);

-- Login com @usuario: retorna SO o e-mail de um @ exato (sem expor a tabela)
create or replace function public.email_do_usuario(p_usuario text)
returns text language sql security definer set search_path = public, auth as $$
  select u.email from auth.users u
  left join public.perfis p on p.id = u.id
  where lower(coalesce(p.usuario, u.raw_user_meta_data->>'usuario','')) = lower(trim(both '@' from p_usuario))
  limit 1;
$$;
grant execute on function public.email_do_usuario(text) to anon, authenticated;
