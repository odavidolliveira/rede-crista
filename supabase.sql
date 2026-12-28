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

-- Circulo (amizade mutua): um pede, o outro aceita
create table if not exists public.amizades (
  id uuid primary key default gen_random_uuid(),
  solicitante_id uuid not null references public.perfis(id) on delete cascade,
  destinatario_id uuid not null references public.perfis(id) on delete cascade,
  status text not null default 'pendente' check (status in ('pendente','aceita')),
  criado_em timestamptz default now(),
  check (solicitante_id <> destinatario_id),
  unique (solicitante_id, destinatario_id)
);
create unique index if not exists amizades_par_unico
  on public.amizades (least(solicitante_id,destinatario_id), greatest(solicitante_id,destinatario_id));
alter table public.amizades enable row level security;
create policy "ver minhas amizades" on public.amizades for select
  using (auth.uid() in (solicitante_id, destinatario_id));
create policy "pedir circulo" on public.amizades for insert
  with check (auth.uid() = solicitante_id and status = 'pendente');
create policy "aceitar circulo" on public.amizades for update
  using (auth.uid() = destinatario_id)
  with check (auth.uid() = destinatario_id and status = 'aceita');
create policy "desfazer circulo" on public.amizades for delete
  using (auth.uid() in (solicitante_id, destinatario_id));

-- Publicacoes com tipo (reflexao/oracao/devocional) e visibilidade (todos/circulo)
alter table public.publicacoes add column if not exists tipo text not null default 'reflexao'
  check (tipo in ('reflexao','oracao','devocional'));
alter table public.publicacoes add column if not exists visibilidade text not null default 'todos'
  check (visibilidade in ('todos','circulo'));
drop policy if exists "publicacoes visiveis" on public.publicacoes;
create policy "publicacoes visiveis" on public.publicacoes for select using (
  visibilidade = 'todos'
  or auth.uid() = autor_id
  or exists (select 1 from public.amizades a where a.status = 'aceita'
    and ((a.solicitante_id = autor_id and a.destinatario_id = auth.uid())
      or (a.destinatario_id = autor_id and a.solicitante_id = auth.uid())))
);

-- "Estou orando" nos pedidos de oracao
create table if not exists public.oracoes (
  publicacao_id uuid not null references public.publicacoes(id) on delete cascade,
  usuario_id uuid not null references public.perfis(id) on delete cascade,
  criado_em timestamptz default now(),
  primary key (publicacao_id, usuario_id)
);
alter table public.oracoes enable row level security;
create policy "ver oracoes" on public.oracoes for select using (
  exists (select 1 from public.publicacoes p where p.id = publicacao_id)
);
create policy "orar" on public.oracoes for insert with check (
  auth.uid() = usuario_id
  and exists (select 1 from public.publicacoes p where p.id = publicacao_id)
);
create policy "parar de orar" on public.oracoes for delete using (auth.uid() = usuario_id);

-- Conversas privadas: so os dois envolvidos veem e enviam
create table if not exists public.mensagens (
  id uuid primary key default gen_random_uuid(),
  remetente_id uuid not null references public.perfis(id) on delete cascade,
  destinatario_id uuid not null references public.perfis(id) on delete cascade,
  texto text not null check (char_length(texto) <= 2000),
  lida boolean not null default false,
  criado_em timestamptz default now(),
  check (remetente_id <> destinatario_id)
);
alter table public.mensagens enable row level security;
create policy "ver minhas conversas" on public.mensagens for select
  using (auth.uid() in (remetente_id, destinatario_id));
create policy "enviar mensagem" on public.mensagens for insert
  with check (auth.uid() = remetente_id);
create policy "marcar lida" on public.mensagens for update
  using (auth.uid() = destinatario_id)
  with check (auth.uid() = destinatario_id);

-- Foto na publicacao (Comunidade)
alter table public.publicacoes add column if not exists foto text;

-- Botao "Amem" em todo post (reflexao, devocional e pedido de oracao)
create table if not exists public.amens (
  publicacao_id uuid not null references public.publicacoes(id) on delete cascade,
  usuario_id uuid not null references public.perfis(id) on delete cascade,
  criado_em timestamptz default now(),
  primary key (publicacao_id, usuario_id)
);
alter table public.amens enable row level security;
create policy "ver amens" on public.amens for select using (
  exists (select 1 from public.publicacoes p where p.id = publicacao_id)
);
create policy "dar amem" on public.amens for insert with check (
  auth.uid() = usuario_id
  and exists (select 1 from public.publicacoes p where p.id = publicacao_id)
);
create policy "desfazer amem" on public.amens for delete using (auth.uid() = usuario_id);

-- Comentarios nos posts (respeitam a visibilidade do post: todos ou circulo)
create table if not exists public.comentarios (
  id uuid primary key default gen_random_uuid(),
  publicacao_id uuid not null references public.publicacoes(id) on delete cascade,
  autor_id uuid not null references public.perfis(id) on delete cascade,
  texto text not null check (char_length(texto) <= 1000),
  criado_em timestamptz default now()
);
alter table public.comentarios enable row level security;
create policy "ver comentarios" on public.comentarios for select using (
  exists (select 1 from public.publicacoes p where p.id = publicacao_id)
);
create policy "comentar" on public.comentarios for insert with check (
  auth.uid() = autor_id
  and exists (select 1 from public.publicacoes p where p.id = publicacao_id)
);
create policy "apagar meu comentario" on public.comentarios for delete
  using (auth.uid() = autor_id);

-- Destino da publicacao: Comunidade (feed) ou Perfil (painel privado, so circulo)
alter table public.publicacoes add column if not exists destino text not null default 'comunidade' check (destino in ('comunidade','perfil'));
drop policy if exists "publicacoes visiveis" on public.publicacoes;
create policy "publicacoes visiveis" on public.publicacoes for select using (
  (destino = 'comunidade' and visibilidade = 'todos')
  or auth.uid() = autor_id
  or exists (select 1 from public.amizades a where a.status = 'aceita'
    and ((a.solicitante_id = autor_id and a.destinatario_id = auth.uid())
      or (a.destinatario_id = autor_id and a.solicitante_id = auth.uid())))
);

-- Cronometros de uso: varios aparelhos na mesma conta SOMAM por
-- incremento (somar_tempos), com lote idempotente (tempos_lotes).
alter table public.perfis add column if not exists tempos jsonb;
create table if not exists public.tempos_lotes(id uuid primary key,usuario_id uuid not null references public.perfis(id) on delete cascade,criado_em timestamptz not null default now());
create index if not exists tempos_lotes_usuario_data on public.tempos_lotes(usuario_id,criado_em desc);
alter table public.tempos_lotes enable row level security;
create or replace function public.somar_tempos(p_lote_id uuid,p_delta jsonb) returns jsonb language plpgsql security definer set search_path=public as $$
declare v_usuario uuid:=auth.uid(); v_atual jsonb; v_inserido uuid; v_secao text; v_chave text; v_categoria text; v_valor numeric;
begin
 if v_usuario is null or p_lote_id is null or jsonb_typeof(p_delta)<>'object' then raise exception 'lote invalido'; end if;
 select tempos into v_atual from public.perfis where id=v_usuario for update;
 if not found then raise exception 'perfil nao encontrado'; end if;
 insert into public.tempos_lotes(id,usuario_id) values(p_lote_id,v_usuario) on conflict(id) do nothing returning id into v_inserido;
 if v_inserido is null then return coalesce(v_atual,'{"v":2,"dias":{},"base":{}}'::jsonb); end if;
 if v_atual is null or jsonb_typeof(v_atual)<>'object' then v_atual:='{"v":2,"dias":{},"base":{}}'::jsonb;
 elsif not(v_atual?'dias' or v_atual?'base') then
  select jsonb_build_object('v',2,'dias','{}'::jsonb,'base',coalesce(jsonb_object_agg(chave,valor) filter(where chave~'^[0-9]{4}$'),'{}'::jsonb)) into v_atual from jsonb_each(v_atual) as t(chave,valor);
 end if;
 v_atual:=jsonb_set(v_atual,'{v}','2'::jsonb,true);
 if jsonb_typeof(v_atual->'dias') is distinct from 'object' then v_atual:=jsonb_set(v_atual,'{dias}','{}'::jsonb,true); end if;
 if jsonb_typeof(v_atual->'base') is distinct from 'object' then v_atual:=jsonb_set(v_atual,'{base}','{}'::jsonb,true); end if;
 foreach v_secao in array array['dias','base'] loop
  if jsonb_typeof(p_delta->v_secao)='object' then
   for v_chave in select key from jsonb_object_keys(p_delta->v_secao) as key loop
    if (v_secao='dias' and v_chave!~'^[0-9]{4}-[0-9]{2}-[0-9]{2}$') or (v_secao='base' and v_chave!~'^[0-9]{4}$') then continue; end if;
    if jsonb_typeof(v_atual->v_secao->v_chave) is distinct from 'object' then v_atual:=jsonb_set(v_atual,array[v_secao,v_chave],'{}'::jsonb,true); end if;
    foreach v_categoria in array array['app','inicio','biblia','cursos','desafio','resto'] loop
     if jsonb_typeof(p_delta->v_secao->v_chave->v_categoria)='number' then
      v_valor:=least(greatest((p_delta->v_secao->v_chave->>v_categoria)::numeric,0),31622400);
      if v_valor>0 then
       v_atual:=jsonb_set(v_atual,array[v_secao,v_chave,v_categoria],to_jsonb((case when jsonb_typeof(v_atual->v_secao->v_chave->v_categoria)='number' then (v_atual->v_secao->v_chave->>v_categoria)::numeric else 0 end)+v_valor),true);
      end if;
     end if;
    end loop;
   end loop;
  end if;
 end loop;
 update public.perfis set tempos=v_atual where id=v_usuario;
 delete from public.tempos_lotes where usuario_id=v_usuario and criado_em<now()-interval '90 days';
 return v_atual;
end; $$;
revoke all on function public.somar_tempos(uuid,jsonb) from public;
revoke all on function public.somar_tempos(uuid,jsonb) from anon;
grant execute on function public.somar_tempos(uuid,jsonb) to authenticated;

-- Notificacoes (sininho): comentario, Amem, circulo, mensagem e oracao
create table if not exists public.notificacoes (
  id uuid primary key default gen_random_uuid(),
  destinatario_id uuid not null references public.perfis(id) on delete cascade,
  ator_id uuid not null references public.perfis(id) on delete cascade,
  tipo text not null check (tipo in ('comentario','amem','oracao','circulo_pedido','circulo_aceito','mensagem')),
  publicacao_id uuid references public.publicacoes(id) on delete cascade,
  referencia_id uuid,
  chave text not null,
  lida boolean not null default false,
  criado_em timestamptz default now(),
  check (destinatario_id <> ator_id)
);
create unique index if not exists notificacoes_chave_unica
  on public.notificacoes (chave) where lida = false;
create index if not exists notificacoes_destinatario_data
  on public.notificacoes (destinatario_id, criado_em desc);
alter table public.notificacoes enable row level security;
drop policy if exists "ver minhas notificacoes" on public.notificacoes;
create policy "ver minhas notificacoes" on public.notificacoes for select
  using (auth.uid() = destinatario_id);
drop policy if exists "criar notificacao da minha acao" on public.notificacoes;
create policy "criar notificacao da minha acao" on public.notificacoes for insert with check (
  auth.uid() = notificacoes.ator_id
  and notificacoes.destinatario_id <> notificacoes.ator_id and (
    (notificacoes.tipo = 'comentario' and exists (
      select 1 from public.comentarios c
      join public.publicacoes p on p.id = c.publicacao_id
      where c.id = notificacoes.referencia_id and c.autor_id = notificacoes.ator_id
        and c.publicacao_id = notificacoes.publicacao_id
        and p.autor_id = notificacoes.destinatario_id))
    or (notificacoes.tipo = 'amem' and exists (
      select 1 from public.amens a
      join public.publicacoes p on p.id = a.publicacao_id
      where a.usuario_id = notificacoes.ator_id
        and a.publicacao_id = notificacoes.publicacao_id
        and p.autor_id = notificacoes.destinatario_id))
    or (notificacoes.tipo = 'oracao' and exists (
      select 1 from public.oracoes o
      join public.publicacoes p on p.id = o.publicacao_id
      where o.usuario_id = notificacoes.ator_id
        and o.publicacao_id = notificacoes.publicacao_id
        and p.autor_id = notificacoes.destinatario_id))
    or (notificacoes.tipo = 'circulo_pedido' and exists (
      select 1 from public.amizades a
      where a.id = notificacoes.referencia_id
        and a.solicitante_id = notificacoes.ator_id
        and a.destinatario_id = notificacoes.destinatario_id
        and a.status = 'pendente'))
    or (notificacoes.tipo = 'circulo_aceito' and exists (
      select 1 from public.amizades a
      where a.id = notificacoes.referencia_id
        and a.solicitante_id = notificacoes.destinatario_id
        and a.destinatario_id = notificacoes.ator_id
        and a.status = 'aceita'))
    or (notificacoes.tipo = 'mensagem' and exists (
      select 1 from public.mensagens m
      where m.id = notificacoes.referencia_id
        and m.remetente_id = notificacoes.ator_id
        and m.destinatario_id = notificacoes.destinatario_id))
  )
);
drop policy if exists "marcar minha notificacao lida" on public.notificacoes;
create policy "marcar minha notificacao lida" on public.notificacoes for update
  using (auth.uid() = destinatario_id)
  with check (auth.uid() = destinatario_id);
drop policy if exists "apagar minha notificacao" on public.notificacoes;
create policy "apagar minha notificacao" on public.notificacoes for delete
  using (auth.uid() = destinatario_id);

-- Moderacao: filtro de imagem no site + denuncia (50 derrubam) + bloqueio dobrando
alter table public.publicacoes add column if not exists removida boolean not null default false;
alter table public.perfis add column if not exists bloqueado_ate timestamptz;
alter table public.perfis add column if not exists nivel_bloqueio int not null default 0;
create table if not exists public.denuncias (
  publicacao_id uuid not null references public.publicacoes(id) on delete cascade,
  usuario_id uuid not null references public.perfis(id) on delete cascade,
  criado_em timestamptz default now(),
  primary key (publicacao_id, usuario_id));
alter table public.denuncias enable row level security;
drop policy if exists "ver minhas denuncias" on public.denuncias;
create policy "ver minhas denuncias" on public.denuncias for select
  using (auth.uid() = usuario_id);
drop policy if exists "denunciar" on public.denuncias;
create policy "denunciar" on public.denuncias for insert with check (
  auth.uid() = usuario_id
  and exists (select 1 from public.publicacoes p
    where p.id = publicacao_id and p.autor_id <> usuario_id and p.removida = false));
-- Post removido some para todos; o autor ainda le o proprio (auditoria)
drop policy if exists "publicacoes visiveis" on public.publicacoes;
create policy "publicacoes visiveis" on public.publicacoes for select using (
  auth.uid() = autor_id
  or (removida = false and (
    (destino = 'comunidade' and visibilidade = 'todos')
    or exists (select 1 from public.amizades a where a.status = 'aceita'
      and ((a.solicitante_id = autor_id and a.destinatario_id = auth.uid())
        or (a.destinatario_id = autor_id and a.solicitante_id = auth.uid())))))
);
-- Bloqueado nao publica (vale no banco, nao so na tela)
drop policy if exists "publicar como eu" on public.publicacoes;
create policy "publicar como eu" on public.publicacoes for insert with check (
  auth.uid() = autor_id
  and exists (select 1 from public.perfis pf where pf.id = auth.uid()
    and (pf.bloqueado_ate is null or pf.bloqueado_ate <= now())));
-- Ninguem apaga o proprio bloqueio editando o perfil
create or replace function public.proteger_bloqueio()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if coalesce(current_setting('app.moderacao', true), '') <> '1' then
    new.bloqueado_ate := old.bloqueado_ate;
    new.nivel_bloqueio := old.nivel_bloqueio;
  end if;
  return new;
end $$;
drop trigger if exists proteger_bloqueio on public.perfis;
create trigger proteger_bloqueio before update on public.perfis
  for each row execute function public.proteger_bloqueio();
-- Aviso de moderacao nas notificacoes (ator = o proprio autor, sem expor quem denunciou)
alter table public.notificacoes drop constraint if exists notificacoes_tipo_check;
alter table public.notificacoes add constraint notificacoes_tipo_check
  check (tipo in ('comentario','amem','oracao','circulo_pedido','circulo_aceito','mensagem','moderacao'));
alter table public.notificacoes drop constraint if exists notificacoes_check;
alter table public.notificacoes add constraint notificacoes_check
  check (destinatario_id <> ator_id or tipo = 'moderacao');
-- Aos 50, derruba e bloqueia dobrando: 24h, 48h, 96h, 192h...
create or replace function public.moderar_por_denuncias()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  total int; autor uuid; ja_removida boolean; nivel int; horas int;
begin
  select count(*) into total from public.denuncias where publicacao_id = new.publicacao_id;
  if total < 50 then return new; end if;
  select autor_id, removida into autor, ja_removida
    from public.publicacoes where id = new.publicacao_id;
  if autor is null or ja_removida then return new; end if;
  perform set_config('app.moderacao', '1', true);
  update public.publicacoes set removida = true where id = new.publicacao_id;
  select nivel_bloqueio + 1 into nivel from public.perfis where id = autor;
  horas := 24 * (2 ^ (nivel - 1));
  update public.perfis
    set nivel_bloqueio = nivel,
        bloqueado_ate = greatest(now(), coalesce(bloqueado_ate, now()))
                        + make_interval(hours => horas)
    where id = autor;
  insert into public.notificacoes
    (destinatario_id, ator_id, tipo, publicacao_id, chave)
    values (autor, autor, 'moderacao', new.publicacao_id,
            'moderacao:' || new.publicacao_id)
    on conflict do nothing;
  return new;
end $$;
drop trigger if exists moderar_por_denuncias on public.denuncias;
create trigger moderar_por_denuncias after insert on public.denuncias
  for each row execute function public.moderar_por_denuncias();

-- Bloqueio de conversa: quem bloqueou nao recebe nem envia mensagem da conta
create table if not exists public.bloqueios (
  bloqueador_id uuid not null references public.perfis(id) on delete cascade,
  bloqueado_id uuid not null references public.perfis(id) on delete cascade,
  criado_em timestamptz default now(),
  primary key (bloqueador_id, bloqueado_id),
  check (bloqueador_id <> bloqueado_id));
alter table public.bloqueios enable row level security;
drop policy if exists "ver meus bloqueios" on public.bloqueios;
create policy "ver meus bloqueios" on public.bloqueios for select
  using (auth.uid() = bloqueador_id);
drop policy if exists "bloquear" on public.bloqueios;
create policy "bloquear" on public.bloqueios for insert
  with check (auth.uid() = bloqueador_id);
drop policy if exists "desbloquear" on public.bloqueios;
create policy "desbloquear" on public.bloqueios for delete
  using (auth.uid() = bloqueador_id);
-- Mensagem nova so entra se nao houver bloqueio em nenhuma direcao.
-- A funcao roda como dona da tabela (security definer) porque quem foi
-- bloqueado nao pode ler o bloqueio do outro, mas a regra precisa enxerga-lo.
create or replace function public.sem_bloqueio_entre(a uuid, b uuid)
returns boolean language sql security definer set search_path = public stable as $$
  select not exists (
    select 1 from public.bloqueios bl
    where (bl.bloqueador_id = a and bl.bloqueado_id = b)
       or (bl.bloqueador_id = b and bl.bloqueado_id = a));
$$;
drop policy if exists "enviar mensagem" on public.mensagens;
create policy "enviar mensagem" on public.mensagens for insert
  with check (auth.uid() = remetente_id
    and public.sem_bloqueio_entre(remetente_id, destinatario_id));

-- Apagar conversa (lixeirinha): cada um e dono do seu chat. Apagar guarda
-- ate quando a conversa foi apagada so para quem apagou; o site esconde as
-- mensagens ate esse momento para essa conta. Mensagem nova depois disso
-- faz a conversa reaparecer so com o que veio depois. O outro lado nao
-- perde nada e nao ve o apagamento de ninguem.
create table if not exists public.conversas_apagadas (
  usuario_id uuid not null references public.perfis(id) on delete cascade,
  outro_id uuid not null references public.perfis(id) on delete cascade,
  apagado_em timestamptz not null default now(),
  primary key (usuario_id, outro_id),
  check (usuario_id <> outro_id));
alter table public.conversas_apagadas enable row level security;
drop policy if exists "ver minhas conversas apagadas" on public.conversas_apagadas;
create policy "ver minhas conversas apagadas" on public.conversas_apagadas for select
  using (auth.uid() = usuario_id);
drop policy if exists "apagar conversa para mim" on public.conversas_apagadas;
create policy "apagar conversa para mim" on public.conversas_apagadas for insert
  with check (auth.uid() = usuario_id);
drop policy if exists "atualizar meu apagamento" on public.conversas_apagadas;
create policy "atualizar meu apagamento" on public.conversas_apagadas for update
  using (auth.uid() = usuario_id)
  with check (auth.uid() = usuario_id);

-- Marca-texto e notas da Biblia + Diario privado.
-- marcacoes: uma linha por versiculo marcado/anotado de cada conta.
-- diario: entradas do devocional (versiculo guardado ou texto livre).
-- As duas sao privadas: so o dono ve, cria, edita e apaga as proprias.
create table if not exists public.marcacoes (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid not null references public.perfis(id) on delete cascade,
  livro int not null check (livro between 0 and 65),
  capitulo int not null check (capitulo >= 1),
  versiculo int not null check (versiculo >= 1),
  cor text check (cor in ('amarelo','verde','azul','rosa')),
  nota text not null default '',
  criado_em timestamptz default now(),
  atualizado_em timestamptz default now(),
  unique (usuario_id, livro, capitulo, versiculo));
alter table public.marcacoes enable row level security;
drop policy if exists "ver minhas marcacoes" on public.marcacoes;
create policy "ver minhas marcacoes" on public.marcacoes for select
  using (auth.uid() = usuario_id);
drop policy if exists "criar minha marcacao" on public.marcacoes;
create policy "criar minha marcacao" on public.marcacoes for insert
  with check (auth.uid() = usuario_id);
drop policy if exists "editar minha marcacao" on public.marcacoes;
create policy "editar minha marcacao" on public.marcacoes for update
  using (auth.uid() = usuario_id)
  with check (auth.uid() = usuario_id);
drop policy if exists "apagar minha marcacao" on public.marcacoes;
create policy "apagar minha marcacao" on public.marcacoes for delete
  using (auth.uid() = usuario_id);
create table if not exists public.diario (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid not null references public.perfis(id) on delete cascade,
  referencia text not null default '',
  texto text not null default '',
  nota text not null default '',
  criado_em timestamptz default now(),
  atualizado_em timestamptz default now());
create index if not exists diario_usuario_data
  on public.diario (usuario_id, criado_em desc);
alter table public.diario enable row level security;
drop policy if exists "ver meu diario" on public.diario;
create policy "ver meu diario" on public.diario for select
  using (auth.uid() = usuario_id);
drop policy if exists "escrever no meu diario" on public.diario;
create policy "escrever no meu diario" on public.diario for insert
  with check (auth.uid() = usuario_id);
drop policy if exists "editar meu diario" on public.diario;
create policy "editar meu diario" on public.diario for update
  using (auth.uid() = usuario_id)
  with check (auth.uid() = usuario_id);
drop policy if exists "apagar do meu diario" on public.diario;
create policy "apagar do meu diario" on public.diario for delete
  using (auth.uid() = usuario_id);

-- Aba Louvor: louvores publicados pelos musicos da rede.
-- Todos ouvem (leitura publica); so o autor publica e apaga o dele.
-- audio_url guarda link direto https ou o arquivo pequeno em data URL
-- (limite de tamanho no site: 3 MB; a coluna aceita ate ~4,5 milhoes
-- de caracteres para caber o arquivo codificado).
create table if not exists public.louvores (
  id uuid primary key default gen_random_uuid(),
  autor_id uuid not null references public.perfis(id) on delete cascade,
  titulo text not null check (char_length(titulo) between 1 and 160),
  audio_url text not null check (char_length(audio_url) <= 4500000),
  criado_em timestamptz default now());
create index if not exists louvores_data
  on public.louvores (criado_em desc);
alter table public.louvores enable row level security;
drop policy if exists "ouvir louvores" on public.louvores;
create policy "ouvir louvores" on public.louvores for select
  using (true);
drop policy if exists "publicar meu louvor" on public.louvores;
create policy "publicar meu louvor" on public.louvores for insert
  with check (auth.uid() = autor_id);
drop policy if exists "apagar meu louvor" on public.louvores;
create policy "apagar meu louvor" on public.louvores for delete
  using (auth.uid() = autor_id);

-- Selo de autoria + denuncia de direitos no Louvor + conquistas na conta.
-- selo_autoria: quem publica curso/aula ou louvor assina com o @ que o
-- material pertence a ele (responsabilidade no @, nao no app).
-- oculto: faixa denunciada pelo detentor dos direitos fica escondida
-- (nao apagada); o autor reativa assinando que e dele, sem depender de
-- ninguem aprovar. desafio_recorde: conquistas do Desafio e dos jogos
-- guardadas na conta (sem esta coluna elas ficavam so no aparelho).
alter table public.perfis add column if not exists desafio_recorde jsonb default '{}'::jsonb;
alter table public.cursos add column if not exists selo_autoria boolean not null default false;
alter table public.louvores add column if not exists selo_autoria boolean not null default false;
alter table public.louvores add column if not exists oculto boolean not null default false;
alter table public.louvores add column if not exists denuncia_direitos_em timestamptz;
-- Faixa escondida some para todos; o autor ainda le a propria (reativar)
drop policy if exists "ouvir louvores" on public.louvores;
create policy "ouvir louvores" on public.louvores for select
  using (oculto = false or auth.uid() = autor_id);
drop policy if exists "editar meu louvor" on public.louvores;
create policy "editar meu louvor" on public.louvores for update
  using (auth.uid() = autor_id)
  with check (auth.uid() = autor_id);
-- Aviso ao autor nas notificacoes (ator = o proprio autor, sem expor quem denunciou)
alter table public.notificacoes drop constraint if exists notificacoes_tipo_check;
alter table public.notificacoes add constraint notificacoes_tipo_check
  check (tipo in ('comentario','amem','oracao','circulo_pedido','circulo_aceito','mensagem','moderacao','louvor_direitos'));
alter table public.notificacoes drop constraint if exists notificacoes_check;
alter table public.notificacoes add constraint notificacoes_check
  check (destinatario_id <> ator_id or tipo in ('moderacao','louvor_direitos'));
-- Denunciar: qualquer conta (menos o autor) esconde a faixa na hora e avisa o autor
create or replace function public.denunciar_louvor_direitos(p_louvor uuid)
returns void language plpgsql security definer set search_path = public as $$
declare
  autor uuid;
begin
  if auth.uid() is null then raise exception 'Entre na sua conta para denunciar.'; end if;
  select autor_id into autor from public.louvores where id = p_louvor;
  if autor is null then raise exception 'Louvor nao encontrado.'; end if;
  if autor = auth.uid() then raise exception 'Voce nao pode denunciar o seu proprio louvor.'; end if;
  update public.louvores
    set oculto = true, denuncia_direitos_em = now()
    where id = p_louvor;
  insert into public.notificacoes
    (destinatario_id, ator_id, tipo, referencia_id, chave)
    values (autor, autor, 'louvor_direitos', p_louvor,
            'louvor_direitos:' || p_louvor)
    on conflict do nothing;
end $$;
grant execute on function public.denunciar_louvor_direitos(uuid) to authenticated;
-- Reativar: so o autor, assinando com o @ que o material pertence a ele
create or replace function public.reativar_louvor(p_louvor uuid)
returns void language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'Entre na sua conta.'; end if;
  update public.louvores
    set oculto = false, selo_autoria = true
    where id = p_louvor and autor_id = auth.uid();
  if not found then raise exception 'So o autor pode reativar este louvor.'; end if;
end $$;
grant execute on function public.reativar_louvor(uuid) to authenticated;

-- Editar a propria publicacao e o proprio comentario (lapis/lixeira no post)
-- Apagar ja existia ("excluir minha publicacao" e "apagar meu comentario").
drop policy if exists "editar minha publicacao" on public.publicacoes;
create policy "editar minha publicacao" on public.publicacoes for update
  using (auth.uid() = autor_id)
  with check (auth.uid() = autor_id);
drop policy if exists "editar meu comentario" on public.comentarios;
create policy "editar meu comentario" on public.comentarios for update
  using (auth.uid() = autor_id)
  with check (auth.uid() = autor_id);
-- Editando, o autor nao desfaz a moderacao nem troca dono/data do post
create or replace function public.proteger_publicacao()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  new.autor_id := old.autor_id;
  new.criado_em := old.criado_em;
  if coalesce(current_setting('app.moderacao', true), '') <> '1' then
    new.removida := old.removida;
  end if;
  return new;
end $$;
drop trigger if exists proteger_publicacao on public.publicacoes;
create trigger proteger_publicacao before update on public.publicacoes
  for each row execute function public.proteger_publicacao();
-- Editando, o autor nao troca dono, post nem data do comentario
create or replace function public.proteger_comentario()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  new.autor_id := old.autor_id;
  new.publicacao_id := old.publicacao_id;
  new.criado_em := old.criado_em;
  return new;
end $$;
drop trigger if exists proteger_comentario on public.comentarios;
create trigger proteger_comentario before update on public.comentarios
  for each row execute function public.proteger_comentario();

-- Avisos do criador: jogadores avisam problemas nas fases do jogo Jesus: Os 3 Anos
create table if not exists public.avisos_criador (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid not null references public.perfis(id) on delete cascade,
  fase text not null check (char_length(fase) <= 160),
  referencia text default '' check (char_length(referencia) <= 80),
  mensagem text not null check (char_length(mensagem) between 1 and 1000),
  criado_em timestamptz default now());
alter table public.avisos_criador enable row level security;
drop policy if exists "avisar o criador" on public.avisos_criador;
create policy "avisar o criador" on public.avisos_criador for insert
  with check (auth.uid() = usuario_id);
drop policy if exists "criador le os avisos" on public.avisos_criador;
create policy "criador le os avisos" on public.avisos_criador for select using (
  exists (select 1 from public.perfis pf where pf.id = auth.uid()
    and lower(pf.usuario) = 'odavidolliveira'));

-- Minha pasta de louvores: louvores guardados acompanham a conta
alter table public.perfis add column if not exists pasta_louvores jsonb default '[]'::jsonb;

-- Sincronização total entre aparelhos: quiz dos cursos, progresso e
-- marcas dos livros, devocionais lidos, anotações, tema, estilo do
-- chat e volumes do jogo acompanham a conta (mescla sem apagar nada).
alter table public.perfis add column if not exists sincronizacao jsonb default '{}'::jsonb;

-- Limite de 1 mensagem fora do círculo: quem ainda não está no círculo
-- um do outro pode abrir a conversa com UMA mensagem (compartilhar
-- louvor/curso/livro conta como essa uma, pois também é uma linha em
-- mensagens). Quem recebeu pode responder normalmente; quem começou
-- só volta a enviar depois que o pedido de círculo for aceito.
-- A trava vale no banco, não só na tela, e apagar a conversa não zera
-- o limite (as mensagens continuam na tabela). Nada é apagado aqui:
-- só cria a função e o gatilho. Pode rodar de novo sem problema.
create or replace function public.limitar_mensagem_fora_do_circulo()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  iniciador uuid;
begin
  -- Trava o par durante a transação: dois envios simultâneos da mesma
  -- pessoa não furam o limite passando os dois pela checagem.
  perform pg_advisory_xact_lock(hashtext(
    least(new.remetente_id, new.destinatario_id)::text || ':' ||
    greatest(new.remetente_id, new.destinatario_id)::text));
  -- No círculo um do outro (pedido aceito, em qualquer direção): livre.
  if exists (
    select 1 from public.amizades a
    where a.status = 'aceita'
      and ((a.solicitante_id = new.remetente_id and a.destinatario_id = new.destinatario_id)
        or (a.solicitante_id = new.destinatario_id and a.destinatario_id = new.remetente_id))
  ) then
    return new;
  end if;
  -- Quem mandou a primeira mensagem da conversa é o iniciador.
  select m.remetente_id into iniciador
  from public.mensagens m
  where (m.remetente_id = new.remetente_id and m.destinatario_id = new.destinatario_id)
     or (m.remetente_id = new.destinatario_id and m.destinatario_id = new.remetente_id)
  order by m.criado_em asc, m.id asc
  limit 1;
  -- Sem conversa ainda: esta é a 1 mensagem permitida.
  -- Quem não começou (recebeu a primeira) pode responder normalmente.
  if iniciador is null or iniciador <> new.remetente_id then
    return new;
  end if;
  raise exception 'Limite de 1 mensagem fora do círculo: para continuar conversando, vocês precisam estar no círculo um do outro.';
end $$;
drop trigger if exists limitar_mensagem_fora_do_circulo on public.mensagens;
create trigger limitar_mensagem_fora_do_circulo
  before insert on public.mensagens
  for each row execute function public.limitar_mensagem_fora_do_circulo();

-- Pasta da Rede: biblioteca musical de todos (colegiado de 3 poderes)
-- Qualquer pessoa logada adiciona um louvor do YouTube para avaliação.
-- 3 curtidas de OUTRAS pessoas aprovam; 1 reprovação remove na hora.
-- Quem adicionou não vota no próprio (pode retirar o próprio).
-- Um voto por pessoa por louvor. A trava vale no banco, não só na tela:
-- votos só entram pela função votar_biblioteca.
-- Só adiciona: não apaga nem altera nada que já existe (nem horas).
-- Pode rodar de novo sem problema.
create table if not exists public.biblioteca_louvores (
  id uuid primary key default gen_random_uuid(),
  video_id text not null unique check (video_id ~ '^[A-Za-z0-9_-]{11}$'),
  titulo text not null check (char_length(titulo) <= 200),
  autor text not null default '' check (char_length(autor) <= 200),
  adicionado_por uuid not null references public.perfis(id) on delete cascade,
  status text not null default 'avaliacao' check (status in ('avaliacao','aprovado')),
  criado_em timestamptz not null default now(),
  aprovado_em timestamptz
);
create table if not exists public.biblioteca_votos (
  louvor_id uuid not null references public.biblioteca_louvores(id) on delete cascade,
  usuario_id uuid not null references public.perfis(id) on delete cascade,
  voto text not null check (voto in ('curtir','reprovar')),
  criado_em timestamptz not null default now(),
  primary key (louvor_id, usuario_id)
);
alter table public.biblioteca_louvores enable row level security;
alter table public.biblioteca_votos enable row level security;
drop policy if exists "ver a pasta da rede" on public.biblioteca_louvores;
create policy "ver a pasta da rede" on public.biblioteca_louvores
  for select using (true);
drop policy if exists "adicionar a pasta da rede" on public.biblioteca_louvores;
create policy "adicionar a pasta da rede" on public.biblioteca_louvores
  for insert with check (auth.uid() = adicionado_por and status = 'avaliacao');
drop policy if exists "ver votos da pasta da rede" on public.biblioteca_votos;
create policy "ver votos da pasta da rede" on public.biblioteca_votos
  for select using (true);
-- Sem policy de insert/update/delete direto: voto, aprovação, remoção e
-- retirada só acontecem pelas funções abaixo (security definer).
create or replace function public.votar_biblioteca(p_louvor uuid, p_voto text)
returns text language plpgsql security definer set search_path = public as $$
declare
  item public.biblioteca_louvores%rowtype;
  curtidas integer;
begin
  if auth.uid() is null then
    raise exception 'Entre na sua conta para votar na Pasta da Rede.';
  end if;
  if p_voto not in ('curtir','reprovar') then
    raise exception 'Voto inválido.';
  end if;
  -- Trava o louvor: votos simultâneos não furam a contagem.
  select * into item from public.biblioteca_louvores
   where id = p_louvor for update;
  if not found then
    raise exception 'Este louvor não está mais em avaliação.';
  end if;
  if item.status <> 'avaliacao' then
    raise exception 'Este louvor já foi aprovado.';
  end if;
  if item.adicionado_por = auth.uid() then
    raise exception 'Quem adicionou não vota no próprio louvor.';
  end if;
  insert into public.biblioteca_votos (louvor_id, usuario_id, voto)
  values (p_louvor, auth.uid(), p_voto)
  on conflict (louvor_id, usuario_id) do update set voto = excluded.voto;
  if p_voto = 'reprovar' then
    delete from public.biblioteca_louvores where id = p_louvor;
    return 'removido';
  end if;
  select count(*) into curtidas from public.biblioteca_votos
   where louvor_id = p_louvor and voto = 'curtir';
  if curtidas >= 3 then
    update public.biblioteca_louvores
       set status = 'aprovado', aprovado_em = now()
     where id = p_louvor;
    return 'aprovado';
  end if;
  return 'avaliacao';
end $$;
grant execute on function public.votar_biblioteca(uuid, text) to authenticated;
create or replace function public.retirar_biblioteca(p_louvor uuid)
returns text language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then
    raise exception 'Entre na sua conta para retirar o louvor.';
  end if;
  delete from public.biblioteca_louvores
   where id = p_louvor and adicionado_por = auth.uid() and status = 'avaliacao';
  if not found then
    raise exception 'Só quem adicionou pode retirar, e só enquanto está em avaliação.';
  end if;
  return 'retirado';
end $$;
grant execute on function public.retirar_biblioteca(uuid) to authenticated;

-- ===== Privacidade de perfis + moderação (3 denúncias) =====
-- Rede Cristã: privacidade de perfis + moderação (3 denúncias)
-- Só adiciona/ajusta regras: NÃO apaga dados, NÃO toca em horas,
-- tempos, sincronização, pasta nem em nenhum conteúdo existente.
-- Pode rodar de novo sem problema.
--
-- 1) PRIVACIDADE: perfis só o dono lê (horas, anotações, sincronização,
--    pasta, progresso ficam privados). O público lê nome/@/bio/foto
--    pela view perfis_publicos.
create or replace view public.perfis_publicos
  with (security_barrier = true) as
  select id, nome, usuario, bio, foto, criado_em,
    coalesce(desafio_recorde->'segredosRede','[]'::jsonb) as segredos_rede,
    coalesce(desafio_recorde->'arcaAnimais','[]'::jsonb) as arca_animais
  from public.perfis;
grant select on public.perfis_publicos to anon, authenticated;
drop policy if exists "perfis visiveis" on public.perfis;
drop policy if exists "ver meu perfil" on public.perfis;
create policy "ver meu perfil" on public.perfis
  for select using (auth.uid() = id);

-- 2) MODERAÇÃO: denúncia de publicação, comentário e curso.
--    3 denúncias derrubam; o criador vê tudo e pode remover.
alter table public.comentarios add column if not exists removido boolean not null default false;
alter table public.cursos add column if not exists removido boolean not null default false;
alter table public.denuncias add column if not exists id uuid not null default gen_random_uuid();
alter table public.denuncias add column if not exists comentario_id uuid references public.comentarios(id) on delete cascade;
alter table public.denuncias add column if not exists curso_id uuid references public.cursos(id) on delete cascade;
alter table public.denuncias alter column publicacao_id drop not null;
do $$
begin
  if exists (select 1 from pg_constraint where conname = 'denuncias_pkey'
             and conrelid = 'public.denuncias'::regclass
             and pg_get_constraintdef(oid) not like '%(id)%') then
    alter table public.denuncias drop constraint denuncias_pkey;
  end if;
  if not exists (select 1 from pg_constraint where conname = 'denuncias_pkey'
                 and conrelid = 'public.denuncias'::regclass) then
    alter table public.denuncias add constraint denuncias_pkey primary key (id);
  end if;
  if not exists (select 1 from pg_constraint where conname = 'denuncias_um_alvo'
                 and conrelid = 'public.denuncias'::regclass) then
    alter table public.denuncias add constraint denuncias_um_alvo check (
      (publicacao_id is not null)::int + (comentario_id is not null)::int
      + (curso_id is not null)::int = 1);
  end if;
end $$;
create unique index if not exists denuncias_post_unica
  on public.denuncias (publicacao_id, usuario_id) where publicacao_id is not null;
create unique index if not exists denuncias_comentario_unica
  on public.denuncias (comentario_id, usuario_id) where comentario_id is not null;
create unique index if not exists denuncias_curso_unica
  on public.denuncias (curso_id, usuario_id) where curso_id is not null;

create or replace function public.eh_criador()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.perfis pf
                 where pf.id = auth.uid() and lower(pf.usuario) = 'odavidolliveira');
$$;
grant execute on function public.eh_criador() to anon, authenticated;

drop policy if exists "ver minhas denuncias" on public.denuncias;
create policy "ver minhas denuncias" on public.denuncias for select
  using (auth.uid() = usuario_id or public.eh_criador());
drop policy if exists "denunciar" on public.denuncias;
create policy "denunciar" on public.denuncias for insert with check (
  auth.uid() = usuario_id
  and (
    (publicacao_id is not null and exists (
      select 1 from public.publicacoes p
      where p.id = publicacao_id and p.autor_id <> usuario_id and p.removida = false))
    or (comentario_id is not null and exists (
      select 1 from public.comentarios c
      where c.id = comentario_id and c.autor_id <> usuario_id and c.removido = false))
    or (curso_id is not null and exists (
      select 1 from public.cursos cu
      where cu.id = curso_id and cu.autor_id <> usuario_id and cu.removido = false))
  ));

-- Conteúdo removido some para todos; autor e criador ainda leem.
drop policy if exists "publicacoes visiveis" on public.publicacoes;
create policy "publicacoes visiveis" on public.publicacoes for select using (
  public.eh_criador()
  or auth.uid() = autor_id
  or (removida = false and (
    (destino = 'comunidade' and visibilidade = 'todos')
    or exists (select 1 from public.amizades a where a.status = 'aceita'
      and ((a.solicitante_id = autor_id and a.destinatario_id = auth.uid())
        or (a.destinatario_id = autor_id and a.solicitante_id = auth.uid())))))
);
drop policy if exists "ver comentarios" on public.comentarios;
create policy "ver comentarios" on public.comentarios for select using (
  public.eh_criador() or auth.uid() = autor_id
  or (removido = false and exists (select 1 from public.publicacoes p where p.id = publicacao_id))
);
drop policy if exists "cursos visiveis" on public.cursos;
create policy "cursos visiveis" on public.cursos for select using (
  public.eh_criador() or auth.uid() = autor_id or removido = false
);

-- Criador remove conteúdo denunciado.
drop policy if exists "criador remove publicacao" on public.publicacoes;
create policy "criador remove publicacao" on public.publicacoes
  for delete using (public.eh_criador());
drop policy if exists "criador remove comentario" on public.comentarios;
create policy "criador remove comentario" on public.comentarios
  for delete using (public.eh_criador());
drop policy if exists "criador remove curso" on public.cursos;
create policy "criador remove curso" on public.cursos
  for delete using (public.eh_criador());

-- Autor editando não desfaz a moderação.
create or replace function public.proteger_comentario()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  new.autor_id := old.autor_id;
  new.publicacao_id := old.publicacao_id;
  new.criado_em := old.criado_em;
  if coalesce(current_setting('app.moderacao', true), '') <> '1' then
    new.removido := old.removido;
  end if;
  return new;
end $$;
create or replace function public.proteger_curso()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  new.autor_id := old.autor_id;
  new.criado_em := old.criado_em;
  if coalesce(current_setting('app.moderacao', true), '') <> '1' then
    new.removido := old.removido;
  end if;
  return new;
end $$;
drop trigger if exists proteger_curso on public.cursos;
create trigger proteger_curso before update on public.cursos
  for each row execute function public.proteger_curso();

-- Às 3 denúncias: post cai e bloqueia dobrando (24h, 48h...);
-- comentário e curso somem da lista.
create or replace function public.moderar_por_denuncias()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  total int; autor uuid; ja_removida boolean; nivel int; horas int;
begin
  perform set_config('app.moderacao', '1', true);
  if new.comentario_id is not null then
    select count(*) into total from public.denuncias where comentario_id = new.comentario_id;
    if total >= 3 then
      update public.comentarios set removido = true where id = new.comentario_id;
    end if;
    return new;
  end if;
  if new.curso_id is not null then
    select count(*) into total from public.denuncias where curso_id = new.curso_id;
    if total >= 3 then
      update public.cursos set removido = true where id = new.curso_id;
    end if;
    return new;
  end if;
  select count(*) into total from public.denuncias where publicacao_id = new.publicacao_id;
  if total < 3 then return new; end if;
  select autor_id, removida into autor, ja_removida
    from public.publicacoes where id = new.publicacao_id;
  if autor is null or ja_removida then return new; end if;
  update public.publicacoes set removida = true where id = new.publicacao_id;
  select nivel_bloqueio + 1 into nivel from public.perfis where id = autor;
  horas := 24 * (2 ^ (nivel - 1));
  update public.perfis
    set nivel_bloqueio = nivel,
        bloqueado_ate = greatest(now(), coalesce(bloqueado_ate, now()))
                        + make_interval(hours => horas)
    where id = autor;
  insert into public.notificacoes
    (destinatario_id, ator_id, tipo, publicacao_id, chave)
    values (autor, autor, 'moderacao', new.publicacao_id,
            'moderacao:' || new.publicacao_id)
    on conflict do nothing;
  return new;
end $$;
drop trigger if exists moderar_por_denuncias on public.denuncias;
create trigger moderar_por_denuncias after insert on public.denuncias
  for each row execute function public.moderar_por_denuncias();

-- ===== Moderadores (nome vermelho + selo no perfil) =====
-- Moderadores da Rede Cristã (nome vermelho + selo no perfil)
-- Só o criador (@odavidolliveira) nomeia e tira moderadores.
-- Moderador tem um único poder: avaliar/tampar (pasta no fim).
-- Ninguém se autonomeia: a trava vale no banco, não só na tela.
-- Só adiciona/ajusta regras: não apaga dados nem toca em horas.
-- Pode rodar de novo sem problema.
create table if not exists public.moderadores (
  usuario_id uuid primary key references public.perfis(id) on delete cascade,
  usuario text not null unique,
  nomeado_por uuid not null references public.perfis(id) on delete cascade,
  criado_em timestamptz not null default now()
);
alter table public.moderadores enable row level security;

create or replace function public.eh_criador()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.perfis pf
                 where pf.id = auth.uid() and lower(pf.usuario) = 'odavidolliveira');
$$;
grant execute on function public.eh_criador() to anon, authenticated;

create or replace function public.eh_moderador()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.moderadores m where m.usuario_id = auth.uid());
$$;
grant execute on function public.eh_moderador() to anon, authenticated;

-- Lista pública (para pintar o nome de vermelho e mostrar o selo).
drop policy if exists "ver moderadores" on public.moderadores;
create policy "ver moderadores" on public.moderadores for select using (true);
-- Só o criador nomeia; o criador não vira moderador dele mesmo.
drop policy if exists "criador nomeia moderador" on public.moderadores;
create policy "criador nomeia moderador" on public.moderadores for insert
  with check (public.eh_criador() and nomeado_por = auth.uid()
    and not exists (select 1 from public.perfis pf
                    where pf.id = usuario_id and lower(pf.usuario) = 'odavidolliveira'));
-- Só o criador tira moderador.
drop policy if exists "criador tira moderador" on public.moderadores;
create policy "criador tira moderador" on public.moderadores for delete
  using (public.eh_criador());

-- Denúncias: só o criador (e quem denunciou) vê. Moderador não vê.
drop policy if exists "ver minhas denuncias" on public.denuncias;
create policy "ver minhas denuncias" on public.denuncias for select
  using (auth.uid() = usuario_id or public.eh_criador());

-- Conteúdo derrubado/tampado: só autor e criador leem. Moderador não.
drop policy if exists "publicacoes visiveis" on public.publicacoes;
create policy "publicacoes visiveis" on public.publicacoes for select using (
  public.eh_criador()
  or auth.uid() = autor_id
  or (removida = false and (
    (destino = 'comunidade' and visibilidade = 'todos')
    or exists (select 1 from public.amizades a where a.status = 'aceita'
      and ((a.solicitante_id = autor_id and a.destinatario_id = auth.uid())
        or (a.destinatario_id = autor_id and a.solicitante_id = auth.uid())))))
);
drop policy if exists "ver comentarios" on public.comentarios;
create policy "ver comentarios" on public.comentarios for select using (
  public.eh_criador() or auth.uid() = autor_id
  or (removido = false and exists (select 1 from public.publicacoes p where p.id = publicacao_id))
);
drop policy if exists "cursos visiveis" on public.cursos;
create policy "cursos visiveis" on public.cursos for select using (
  public.eh_criador() or auth.uid() = autor_id or removido = false
);

-- Remover de vez: só o criador. Moderador nunca deleta.
drop policy if exists "criador remove publicacao" on public.publicacoes;
create policy "criador remove publicacao" on public.publicacoes
  for delete using (public.eh_criador());
drop policy if exists "criador remove comentario" on public.comentarios;
create policy "criador remove comentario" on public.comentarios
  for delete using (public.eh_criador());
drop policy if exists "criador remove curso" on public.cursos;
create policy "criador remove curso" on public.cursos
  for delete using (public.eh_criador());

-- ===== Candidatura a moderador (no perfil do criador) =====
-- Para todo mundo aparece só a CONTAGEM; quem se candidatou, só o
-- criador vê. Aprovar = virar moderador (tabela acima) e sair da lista.
-- Só adiciona/ajusta regras: não apaga dados nem toca em horas.
-- Pode rodar de novo sem problema.
create table if not exists public.candidaturas_moderador (
  usuario_id uuid primary key references public.perfis(id) on delete cascade,
  usuario text not null,
  criado_em timestamptz not null default now()
);
alter table public.candidaturas_moderador enable row level security;

-- Contagem pública sem expor quem se candidatou.
create or replace function public.contar_candidaturas_moderador()
returns bigint language sql stable security definer set search_path = public as $$
  select count(*) from public.candidaturas_moderador;
$$;
grant execute on function public.contar_candidaturas_moderador() to anon, authenticated;

-- Só o criador vê a lista; cada pessoa vê só a própria candidatura.
drop policy if exists "ver candidaturas" on public.candidaturas_moderador;
create policy "ver candidaturas" on public.candidaturas_moderador for select
  using (auth.uid() = usuario_id or public.eh_criador());
-- Candidatar-se: só por si mesmo, com o próprio @; criador e quem já
-- é moderador não se candidatam. Uma candidatura por pessoa (PK).
drop policy if exists "candidatar-se a moderador" on public.candidaturas_moderador;
create policy "candidatar-se a moderador" on public.candidaturas_moderador for insert
  with check (
    auth.uid() = usuario_id
    and not public.eh_criador()
    and not exists (select 1 from public.moderadores m where m.usuario_id = usuario_id)
    and exists (select 1 from public.perfis pf
                where pf.id = usuario_id and pf.usuario = usuario)
  );
-- Desistir (a própria pessoa) ou recusar/aprovar limpando (o criador).
drop policy if exists "desistir ou recusar candidatura" on public.candidaturas_moderador;
create policy "desistir ou recusar candidatura" on public.candidaturas_moderador for delete
  using (auth.uid() = usuario_id or public.eh_criador());

-- ===== Pasta "Impróprio — moderador solicitou avaliação" =====
-- Único poder do moderador: AVALIAR. Tampar some com o conteúdo da
-- rede para todo mundo e manda para o criador decidir: remover de
-- vez ou devolver. Moderador NÃO deleta nem devolve (trava no banco).
-- Público vê só os NÚMEROS (contar_avaliacao_criador), nunca o
-- conteúdo nem quem denunciou/moderou.
-- Item derrubado por 3 denúncias entra na mesma pasta (origem
-- 'denuncias'), sem duplicar: uma linha por conteúdo. Devolver limpa
-- as denúncias daquele item (decisão do criador zera a contagem).
-- Só adiciona/ajusta regras: não apaga dados nem toca em horas.
-- Pode rodar de novo sem problema.
create table if not exists public.avaliacao_criador (
  tipo text not null check (tipo in ('post','comentario','curso','louvor')),
  alvo_id uuid not null,
  origem text not null check (origem in ('moderador','denuncias')),
  moderador_id uuid references public.perfis(id) on delete set null,
  criado_em timestamptz not null default now(),
  primary key (tipo, alvo_id)
);
alter table public.avaliacao_criador enable row level security;
-- Só o criador vê a pasta; ninguém insere direto (só pelas funções).
drop policy if exists "criador ve avaliacao" on public.avaliacao_criador;
create policy "criador ve avaliacao" on public.avaliacao_criador for select
  using (public.eh_criador());
drop policy if exists "criador limpa avaliacao" on public.avaliacao_criador;
create policy "criador limpa avaliacao" on public.avaliacao_criador for delete
  using (public.eh_criador());

-- Contagem pública por tipo, sem expor conteúdo nem pessoas.
create or replace function public.contar_avaliacao_criador()
returns jsonb language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'post', count(*) filter (where tipo = 'post'),
    'comentario', count(*) filter (where tipo = 'comentario'),
    'curso', count(*) filter (where tipo = 'curso'),
    'louvor', count(*) filter (where tipo = 'louvor'),
    'total', count(*))
  from public.avaliacao_criador;
$$;
grant execute on function public.contar_avaliacao_criador() to anon, authenticated;

-- Tampar: só moderador, nunca o próprio conteúdo. Some da rede e
-- entra na pasta do criador. Não deleta nada.
create or replace function public.tampar_improprio(p_tipo text, p_id uuid)
returns void language plpgsql security definer set search_path = public as $$
declare
  autor uuid;
begin
  if not public.eh_moderador() then
    raise exception 'So moderador pode avaliar como improprio.';
  end if;
  perform set_config('app.moderacao', '1', true);
  if p_tipo = 'post' then
    select autor_id into autor from public.publicacoes where id = p_id;
    if autor is null then raise exception 'Publicacao nao encontrada.'; end if;
    if autor = auth.uid() then raise exception 'Voce nao pode tampar a propria publicacao.'; end if;
    update public.publicacoes set removida = true where id = p_id;
  elsif p_tipo = 'comentario' then
    select autor_id into autor from public.comentarios where id = p_id;
    if autor is null then raise exception 'Comentario nao encontrado.'; end if;
    if autor = auth.uid() then raise exception 'Voce nao pode tampar o proprio comentario.'; end if;
    update public.comentarios set removido = true where id = p_id;
  elsif p_tipo = 'curso' then
    select autor_id into autor from public.cursos where id = p_id;
    if autor is null then raise exception 'Curso nao encontrado.'; end if;
    if autor = auth.uid() then raise exception 'Voce nao pode tampar o proprio curso.'; end if;
    update public.cursos set removido = true where id = p_id;
  elsif p_tipo = 'louvor' then
    select autor_id into autor from public.louvores where id = p_id;
    if autor is null then raise exception 'Louvor nao encontrado.'; end if;
    if autor = auth.uid() then raise exception 'Voce nao pode tampar o proprio louvor.'; end if;
    update public.louvores set oculto = true where id = p_id;
  else
    raise exception 'Tipo invalido.';
  end if;
  insert into public.avaliacao_criador (tipo, alvo_id, origem, moderador_id)
  values (p_tipo, p_id, 'moderador', auth.uid())
  on conflict (tipo, alvo_id) do nothing;
end $$;
grant execute on function public.tampar_improprio(text, uuid) to authenticated;

-- Decidir: só o criador. 'remover' apaga de vez; 'devolver' volta a
-- aparecer e limpa as denúncias daquele item.
create or replace function public.decidir_avaliacao_criador(p_tipo text, p_id uuid, p_decisao text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.eh_criador() then
    raise exception 'So o criador decide a avaliacao.';
  end if;
  if p_decisao not in ('remover','devolver') then
    raise exception 'Decisao invalida.';
  end if;
  perform set_config('app.moderacao', '1', true);
  if p_decisao = 'remover' then
    if p_tipo = 'post' then delete from public.publicacoes where id = p_id;
    elsif p_tipo = 'comentario' then delete from public.comentarios where id = p_id;
    elsif p_tipo = 'curso' then delete from public.cursos where id = p_id;
    elsif p_tipo = 'louvor' then delete from public.louvores where id = p_id;
    else raise exception 'Tipo invalido.'; end if;
  else
    if p_tipo = 'post' then
      update public.publicacoes set removida = false where id = p_id;
      delete from public.denuncias where publicacao_id = p_id;
    elsif p_tipo = 'comentario' then
      update public.comentarios set removido = false where id = p_id;
      delete from public.denuncias where comentario_id = p_id;
    elsif p_tipo = 'curso' then
      update public.cursos set removido = false where id = p_id;
      delete from public.denuncias where curso_id = p_id;
    elsif p_tipo = 'louvor' then
      update public.louvores set oculto = false where id = p_id;
    else raise exception 'Tipo invalido.'; end if;
  end if;
  delete from public.avaliacao_criador where tipo = p_tipo and alvo_id = p_id;
end $$;
grant execute on function public.decidir_avaliacao_criador(text, uuid, text) to authenticated;

-- Louvor tampado para avaliação: autor não reativa sozinho (só o
-- criador devolve). Denúncia de direitos continua como antes.
create or replace function public.reativar_louvor(p_louvor uuid)
returns void language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'Entre na sua conta.'; end if;
  if exists (select 1 from public.avaliacao_criador
             where tipo = 'louvor' and alvo_id = p_louvor) then
    raise exception 'Este louvor aguarda a avaliacao do criador.';
  end if;
  update public.louvores
    set oculto = false, selo_autoria = true
    where id = p_louvor and autor_id = auth.uid();
  if not found then raise exception 'So o autor pode reativar este louvor.'; end if;
end $$;
grant execute on function public.reativar_louvor(uuid) to authenticated;

-- Criador lê louvor oculto (pasta de avaliação); autor lê o próprio.
drop policy if exists "ouvir louvores" on public.louvores;
create policy "ouvir louvores" on public.louvores for select
  using (oculto = false or auth.uid() = autor_id or public.eh_criador());
-- Criador remove louvor de vez pelo painel, se precisar.
drop policy if exists "criador remove louvor" on public.louvores;
create policy "criador remove louvor" on public.louvores
  for delete using (public.eh_criador());

-- 3 denúncias derrubam E entram na pasta do criador (sem duplicar).
create or replace function public.moderar_por_denuncias()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  total int; autor uuid; ja_removida boolean; nivel int; horas int;
begin
  perform set_config('app.moderacao', '1', true);
  if new.comentario_id is not null then
    select count(*) into total from public.denuncias where comentario_id = new.comentario_id;
    if total >= 3 then
      update public.comentarios set removido = true where id = new.comentario_id;
      insert into public.avaliacao_criador (tipo, alvo_id, origem)
      values ('comentario', new.comentario_id, 'denuncias')
      on conflict (tipo, alvo_id) do nothing;
    end if;
    return new;
  end if;
  if new.curso_id is not null then
    select count(*) into total from public.denuncias where curso_id = new.curso_id;
    if total >= 3 then
      update public.cursos set removido = true where id = new.curso_id;
      insert into public.avaliacao_criador (tipo, alvo_id, origem)
      values ('curso', new.curso_id, 'denuncias')
      on conflict (tipo, alvo_id) do nothing;
    end if;
    return new;
  end if;
  select count(*) into total from public.denuncias where publicacao_id = new.publicacao_id;
  if total < 3 then return new; end if;
  select autor_id, removida into autor, ja_removida
    from public.publicacoes where id = new.publicacao_id;
  if autor is null then return new; end if;
  if not ja_removida then
    update public.publicacoes set removida = true where id = new.publicacao_id;
    select nivel_bloqueio + 1 into nivel from public.perfis where id = autor;
    horas := 24 * (2 ^ (nivel - 1));
    update public.perfis
      set nivel_bloqueio = nivel,
          bloqueado_ate = greatest(now(), coalesce(bloqueado_ate, now()))
                          + make_interval(hours => horas)
      where id = autor;
    insert into public.notificacoes
      (destinatario_id, ator_id, tipo, publicacao_id, chave)
      values (autor, autor, 'moderacao', new.publicacao_id,
              'moderacao:' || new.publicacao_id)
      on conflict do nothing;
  end if;
  insert into public.avaliacao_criador (tipo, alvo_id, origem)
  values ('post', new.publicacao_id, 'denuncias')
  on conflict (tipo, alvo_id) do nothing;
  return new;
end $$;
drop trigger if exists moderar_por_denuncias on public.denuncias;
create trigger moderar_por_denuncias after insert on public.denuncias
  for each row execute function public.moderar_por_denuncias();

-- ===== Coleção de segredos pública no perfil =====
-- Qualquer um vê a coleção de easter eggs clicando no perfil, mesmo
-- fora do círculo. A view expõe SÓ segredos_rede e arca_animais
-- (colecionáveis), nenhum dado privado. Só adiciona, não apaga nada,
-- não toca em horas. Pode rodar de novo sem problema.
create or replace view public.perfis_publicos
  with (security_barrier = true) as
  select id, nome, usuario, bio, foto, criado_em,
    coalesce(desafio_recorde->'segredosRede','[]'::jsonb) as segredos_rede,
    coalesce(desafio_recorde->'arcaAnimais','[]'::jsonb) as arca_animais
  from public.perfis;
grant select on public.perfis_publicos to anon, authenticated;

-- ===== Mensagem do sistema no feed =====
-- Post fixado no topo da Comunidade como sistema, sem perfil de
-- pessoa. Todo mundo lê; só o criador troca o texto (painel no
-- perfil dele, sem código). Sem linha na tabela, o app mostra a
-- mensagem que já vem nele (v1.62). Só adiciona, não apaga nada,
-- não toca em horas. Pode rodar de novo sem problema.
create table if not exists public.mensagem_sistema (
  id int primary key check (id = 1),
  texto text not null default '' check (char_length(texto) <= 2000),
  ativo boolean not null default true,
  atualizado_em timestamptz not null default now());
alter table public.mensagem_sistema enable row level security;
drop policy if exists "ler mensagem do sistema" on public.mensagem_sistema;
create policy "ler mensagem do sistema" on public.mensagem_sistema
  for select using (true);
drop policy if exists "criador escreve mensagem do sistema" on public.mensagem_sistema;
create policy "criador escreve mensagem do sistema" on public.mensagem_sistema
  for insert with check (public.eh_criador());
drop policy if exists "criador troca mensagem do sistema" on public.mensagem_sistema;
create policy "criador troca mensagem do sistema" on public.mensagem_sistema
  for update using (public.eh_criador()) with check (public.eh_criador());
grant select on public.mensagem_sistema to anon, authenticated;
grant insert, update on public.mensagem_sistema to authenticated;

-- ===== Álbum de conquistas público no perfil =====
-- Qualquer um vê o álbum clicando no perfil, mesmo fora do círculo:
-- a view expõe, além de segredos_rede e arca_animais, SÓ o progresso
-- dos jogos (jogos_conquistas) e do Mestre da Palavra
-- (quiz_conquistas) — colecionáveis, nenhum dado privado (horas,
-- anotações, pasta e sincronização continuam só do dono). Só
-- adiciona, não apaga nada, não toca em horas. Pode rodar de novo.
create or replace view public.perfis_publicos
  with (security_barrier = true) as
  select id, nome, usuario, bio, foto, criado_em,
    coalesce(desafio_recorde->'segredosRede','[]'::jsonb) as segredos_rede,
    coalesce(desafio_recorde->'arcaAnimais','[]'::jsonb) as arca_animais,
    coalesce(desafio_recorde->'jogos','{}'::jsonb) as jogos_conquistas,
    jsonb_build_object(
      'rodadas', coalesce((desafio_recorde->>'rodadas')::int,0),
      'melhorAcertos', coalesce((desafio_recorde->>'melhorAcertos')::int,0),
      'melhorPontos', coalesce((desafio_recorde->>'melhorPontos')::int,0),
      'temas', coalesce(desafio_recorde->'temas','{}'::jsonb)
    ) as quiz_conquistas
  from public.perfis;
grant select on public.perfis_publicos to anon, authenticated;

-- ===== Página do perfil no álbum de conquistas =====
-- Completar o perfil (foto, 5 primeiros amigos, primeira publicação)
-- também é conquista, com página própria no álbum. A view expõe,
-- além do que já expunha, SÓ esse avanço (perfil_conquistas) —
-- colecionável, nenhum dado privado. Só adiciona, não apaga nada,
-- não toca em horas. Pode rodar de novo sem problema.
create or replace view public.perfis_publicos
  with (security_barrier = true) as
  select id, nome, usuario, bio, foto, criado_em,
    coalesce(desafio_recorde->'segredosRede','[]'::jsonb) as segredos_rede,
    coalesce(desafio_recorde->'arcaAnimais','[]'::jsonb) as arca_animais,
    coalesce(desafio_recorde->'jogos','{}'::jsonb) as jogos_conquistas,
    jsonb_build_object(
      'rodadas', coalesce((desafio_recorde->>'rodadas')::int,0),
      'melhorAcertos', coalesce((desafio_recorde->>'melhorAcertos')::int,0),
      'melhorPontos', coalesce((desafio_recorde->>'melhorPontos')::int,0),
      'temas', coalesce(desafio_recorde->'temas','{}'::jsonb)
    ) as quiz_conquistas,
    coalesce(desafio_recorde->'perfilCompleto','{}'::jsonb) as perfil_conquistas
  from public.perfis;
grant select on public.perfis_publicos to anon, authenticated;

-- ===== Protocolo de conta inativa (6 meses) =====
-- Conta 6 meses sem entrar PODE ser removida para liberar espaço,
-- mas NUNCA automaticamente: o criador avisa antes (notificação
-- dentro da Rede), espera pelo menos 30 dias do aviso e só apaga
-- com a confirmação dele no painel do perfil. Entrar na Rede marca
-- a última atividade e cancela o aviso. Ao rodar este SQL, as
-- contas que já existem começam a contar de agora (ninguém fica
-- devendo tempo passado). Só adiciona colunas/funções, não apaga
-- nada ao rodar e não toca em horas. Pode rodar de novo.
alter table public.perfis
  add column if not exists ultima_atividade_em timestamptz not null default now();
alter table public.perfis
  add column if not exists aviso_inatividade_em timestamptz;

-- Aviso dentro da Rede (ator = a própria pessoa, como moderação)
alter table public.notificacoes drop constraint if exists notificacoes_tipo_check;
alter table public.notificacoes add constraint notificacoes_tipo_check
  check (tipo in ('comentario','amem','oracao','circulo_pedido','circulo_aceito','mensagem','moderacao','louvor_direitos','inatividade'));
alter table public.notificacoes drop constraint if exists notificacoes_check;
alter table public.notificacoes add constraint notificacoes_check
  check (destinatario_id <> ator_id or tipo in ('moderacao','louvor_direitos','inatividade'));

-- Ninguém mexe no próprio relógio de inatividade por fora das
-- funções abaixo: aviso não some na mão e atividade não vai pro futuro.
create or replace function public.proteger_inatividade()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if coalesce(current_setting('rc.inatividade', true), '') = '1' then
    return new;
  end if;
  if auth.uid() is not null and not public.eh_criador() then
    new.aviso_inatividade_em := old.aviso_inatividade_em;
    if new.ultima_atividade_em > now() then
      new.ultima_atividade_em := now();
    end if;
  end if;
  return new;
end $$;
drop trigger if exists proteger_inatividade on public.perfis;
create trigger proteger_inatividade before update on public.perfis
  for each row execute function public.proteger_inatividade();

-- Entrar na Rede: marca atividade e cancela o aviso.
create or replace function public.registrar_atividade()
returns timestamptz language plpgsql security definer set search_path = public as $$
declare agora timestamptz := now();
begin
  if auth.uid() is null then raise exception 'Entre na sua conta.'; end if;
  perform set_config('rc.inatividade', '1', true);
  update public.perfis
     set ultima_atividade_em = agora, aviso_inatividade_em = null
   where id = auth.uid();
  return agora;
end $$;
grant execute on function public.registrar_atividade() to authenticated;

-- Painel do criador: contas com 5+ meses sem entrar (para avisar
-- com antecedência). O criador nunca aparece na lista.
create or replace function public.listar_contas_inativas()
returns table (id uuid, nome text, usuario text, criado_em timestamptz,
               ultima_atividade_em timestamptz, aviso_inatividade_em timestamptz)
language plpgsql security definer set search_path = public as $$
begin
  if not public.eh_criador() then
    raise exception 'So o criador ve as contas inativas.';
  end if;
  return query
    select pf.id, pf.nome, pf.usuario, pf.criado_em,
           pf.ultima_atividade_em, pf.aviso_inatividade_em
      from public.perfis pf
     where lower(pf.usuario) <> 'odavidolliveira'
       and pf.ultima_atividade_em < now() - interval '5 months'
     order by pf.ultima_atividade_em;
end $$;
grant execute on function public.listar_contas_inativas() to authenticated;

-- Avisar antes: só com 5+ meses sem entrar. Se já foi avisada e
-- continua sem entrar, mantém a data do primeiro aviso (o prazo de
-- 30 dias não recomeça a cada clique).
create or replace function public.avisar_conta_inativa(p_id uuid)
returns timestamptz language plpgsql security definer set search_path = public as $$
declare alvo record;
begin
  if not public.eh_criador() then
    raise exception 'So o criador avisa conta inativa.';
  end if;
  select * into alvo from public.perfis where id = p_id;
  if alvo is null then raise exception 'Conta nao encontrada.'; end if;
  if lower(alvo.usuario) = 'odavidolliveira' then
    raise exception 'A conta do criador nao entra no protocolo.';
  end if;
  if alvo.ultima_atividade_em >= now() - interval '5 months' then
    raise exception 'Essa conta entrou faz pouco tempo.';
  end if;
  if alvo.aviso_inatividade_em is not null then
    return alvo.aviso_inatividade_em;
  end if;
  perform set_config('rc.inatividade', '1', true);
  update public.perfis set aviso_inatividade_em = now() where id = p_id;
  insert into public.notificacoes
    (destinatario_id, ator_id, tipo, chave)
    values (p_id, p_id, 'inatividade', 'inatividade:' || p_id)
    on conflict do nothing;
  return now();
end $$;
grant execute on function public.avisar_conta_inativa(uuid) to authenticated;

-- Apagar: SÓ o criador, SÓ com 6+ meses sem entrar E aviso com
-- pelo menos 30 dias. Apaga o login; perfil e publicações caem
-- junto pelas cascatas que já existem. Sem essas condições, recusa.
create or replace function public.apagar_conta_inativa(p_id uuid)
returns boolean language plpgsql security definer set search_path = public as $$
declare alvo record;
begin
  if not public.eh_criador() then
    raise exception 'So o criador apaga conta inativa.';
  end if;
  if p_id = auth.uid() then
    raise exception 'Voce nao pode apagar a propria conta por aqui.';
  end if;
  select * into alvo from public.perfis where id = p_id;
  if alvo is null then raise exception 'Conta nao encontrada.'; end if;
  if lower(alvo.usuario) = 'odavidolliveira' then
    raise exception 'A conta do criador nao entra no protocolo.';
  end if;
  if alvo.ultima_atividade_em >= now() - interval '6 months' then
    raise exception 'Ainda nao fez 6 meses sem entrar.';
  end if;
  if alvo.aviso_inatividade_em is null
     or alvo.aviso_inatividade_em > now() - interval '30 days' then
    raise exception 'Precisa avisar antes e esperar 30 dias do aviso.';
  end if;
  delete from auth.users where id = p_id;
  if not found then
    delete from public.perfis where id = p_id;
  end if;
  return true;
end $$;
grant execute on function public.apagar_conta_inativa(uuid) to authenticated;

-- ===== Cidadão ou Infiltrado?: 👍/🚫, motivo e bloqueio 24h =====
-- No fim da partida cada jogador pode dar 👍 jogou bem ou 🚫
-- denunciar outro jogador (um voto por pessoa em cada partida,
-- nunca em si mesmo; bot não entra porque não tem conta).
-- Denunciar pede o motivo (xingou, ofendeu, gritando no jogo...)
-- e vai para o painel de moderação/criador avaliar: moderador
-- marca que avaliou, só o criador mantém ou diz que não vale
-- (não vale sai da contagem e pode levantar o bloqueio).
-- 10 denúncias de pessoas DIFERENTES = bloqueado por 24 horas
-- nos jogos multiplayer (Cidadão ou Infiltrado? e De dois em dois
-- junto); jogos de 1 jogador continuam liberados e o perfil
-- mostra "bloqueado por 24 horas". 👍 recebidos contam no perfil.
-- Só adiciona tabelas/funções, não apaga nada, não toca em horas.
-- Pode rodar de novo sem problema.
create table if not exists public.infiltrado_avaliacoes (
  id uuid primary key default gen_random_uuid(),
  avaliador_id uuid not null references public.perfis(id) on delete cascade,
  alvo_id uuid not null references public.perfis(id) on delete cascade,
  partida text not null check (char_length(partida) between 1 and 80),
  tipo text not null check (tipo in ('like','denuncia')),
  motivo text check (motivo is null or char_length(motivo) <= 300),
  ciclo int not null default 1,
  valida boolean not null default true,
  status text not null default 'pendente'
    check (status in ('pendente','avaliada_moderador','mantida','nao_vale')),
  moderador_id uuid references public.perfis(id) on delete set null,
  avaliado_em timestamptz,
  decidido_em timestamptz,
  criado_em timestamptz not null default now(),
  check (avaliador_id <> alvo_id),
  check ((tipo = 'denuncia' and motivo is not null
          and char_length(trim(motivo)) >= 3)
         or (tipo = 'like' and motivo is null)),
  unique (avaliador_id, alvo_id, partida)
);
create table if not exists public.infiltrado_bloqueios (
  usuario_id uuid primary key references public.perfis(id) on delete cascade,
  bloqueado_desde timestamptz,
  bloqueado_ate timestamptz,
  ciclo int not null default 1,
  atualizado_em timestamptz not null default now()
);
alter table public.infiltrado_avaliacoes enable row level security;
alter table public.infiltrado_bloqueios enable row level security;
-- Ninguém lê/escreve direto: só pelas funções abaixo.
revoke all on public.infiltrado_avaliacoes from anon, authenticated;
revoke all on public.infiltrado_bloqueios from anon, authenticated;

-- Meu estado: bloqueado até quando, 👍 recebidos e denúncias do
-- ciclo atual. Bloqueio vencido vira o ciclo (denúncias feitas
-- durante o bloqueio contam para o próximo ciclo).
create or replace function public.status_bloqueio_jogos()
returns jsonb language plpgsql security definer set search_path = public as $$
declare estado record; total_likes int; total_denuncias int;
begin
  if auth.uid() is null then raise exception 'Entre na sua conta.'; end if;
  insert into public.infiltrado_bloqueios (usuario_id)
    values (auth.uid()) on conflict (usuario_id) do nothing;
  select * into estado from public.infiltrado_bloqueios
    where usuario_id = auth.uid() for update;
  if estado.bloqueado_ate is not null and estado.bloqueado_ate <= now() then
    update public.infiltrado_avaliacoes
       set ciclo = estado.ciclo + 1
     where alvo_id = auth.uid() and tipo = 'denuncia'
       and ciclo = estado.ciclo
       and criado_em > estado.bloqueado_desde;
    update public.infiltrado_bloqueios
       set bloqueado_desde = null, bloqueado_ate = null,
           ciclo = estado.ciclo + 1, atualizado_em = now()
     where usuario_id = auth.uid()
     returning * into estado;
  end if;
  select count(distinct avaliador_id) into total_likes
    from public.infiltrado_avaliacoes
   where alvo_id = auth.uid() and tipo = 'like' and valida;
  select count(distinct avaliador_id) into total_denuncias
    from public.infiltrado_avaliacoes
   where alvo_id = auth.uid() and tipo = 'denuncia' and valida
     and ciclo = estado.ciclo;
  return jsonb_build_object(
    'bloqueado_ate', estado.bloqueado_ate,
    'likes', total_likes,
    'denuncias', total_denuncias);
end $$;
grant execute on function public.status_bloqueio_jogos() to authenticated;

-- Selo público do perfil: só diz se está bloqueado e até quando.
create or replace function public.bloqueio_jogos(p_id uuid)
returns jsonb language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'bloqueado', coalesce(bloqueado_ate > now(), false),
    'bloqueado_ate', case when bloqueado_ate > now()
                          then bloqueado_ate else null end)
    from (select (select bloqueado_ate
                    from public.infiltrado_bloqueios
                   where usuario_id = p_id) as bloqueado_ate) s;
$$;
grant execute on function public.bloqueio_jogos(uuid) to anon, authenticated;

-- Avaliar no fim da partida: um voto por pessoa/partida. A 10ª
-- denúncia de pessoa diferente bloqueia o multiplayer por 24h.
create or replace function public.avaliar_infiltrado(
  p_alvo uuid, p_tipo text, p_partida text, p_motivo text default null)
returns jsonb language plpgsql security definer set search_path = public as $$
declare estado record; existente record; total int; motivo_limpo text;
begin
  if auth.uid() is null then raise exception 'Entre na sua conta.'; end if;
  if p_tipo not in ('like','denuncia') then
    raise exception 'Avaliacao invalida.';
  end if;
  if p_alvo is null or p_alvo = auth.uid() then
    raise exception 'Voce nao pode se avaliar.';
  end if;
  if p_partida is null or char_length(trim(p_partida)) < 1
     or char_length(p_partida) > 80 then
    raise exception 'Partida invalida.';
  end if;
  motivo_limpo := nullif(trim(coalesce(p_motivo, '')), '');
  if p_tipo = 'denuncia' and (motivo_limpo is null
     or char_length(motivo_limpo) < 3) then
    raise exception 'Escreva o motivo da denuncia.';
  end if;
  if p_tipo = 'like' then motivo_limpo := null; end if;
  if not exists (select 1 from public.perfis where id = p_alvo) then
    raise exception 'Jogador nao encontrado.';
  end if;
  insert into public.infiltrado_bloqueios (usuario_id)
    values (p_alvo) on conflict (usuario_id) do nothing;
  select * into estado from public.infiltrado_bloqueios
    where usuario_id = p_alvo for update;
  if estado.bloqueado_ate is not null and estado.bloqueado_ate <= now() then
    update public.infiltrado_avaliacoes
       set ciclo = estado.ciclo + 1
     where alvo_id = p_alvo and tipo = 'denuncia'
       and ciclo = estado.ciclo
       and criado_em > estado.bloqueado_desde;
    update public.infiltrado_bloqueios
       set bloqueado_desde = null, bloqueado_ate = null,
           ciclo = estado.ciclo + 1, atualizado_em = now()
     where usuario_id = p_alvo
     returning * into estado;
  end if;
  insert into public.infiltrado_avaliacoes
    (avaliador_id, alvo_id, partida, tipo, motivo, ciclo)
    values (auth.uid(), p_alvo, trim(p_partida), p_tipo,
            motivo_limpo, estado.ciclo)
    on conflict (avaliador_id, alvo_id, partida) do nothing
    returning * into existente;
  if existente.id is null then
    select * into existente from public.infiltrado_avaliacoes
     where avaliador_id = auth.uid() and alvo_id = p_alvo
       and partida = trim(p_partida);
    return jsonb_build_object('ok', true, 'ja_avaliou', true,
                              'tipo', existente.tipo);
  end if;
  if p_tipo = 'denuncia'
     and (estado.bloqueado_ate is null or estado.bloqueado_ate <= now()) then
    select count(distinct avaliador_id) into total
      from public.infiltrado_avaliacoes
     where alvo_id = p_alvo and tipo = 'denuncia' and valida
       and ciclo = estado.ciclo;
    if total >= 10 then
      update public.infiltrado_bloqueios
         set bloqueado_desde = now(),
             bloqueado_ate = now() + interval '24 hours',
             atualizado_em = now()
       where usuario_id = p_alvo;
    end if;
  end if;
  return jsonb_build_object('ok', true, 'ja_avaliou', false,
                            'tipo', p_tipo);
end $$;
grant execute on function public.avaliar_infiltrado(uuid, text, text, text)
  to authenticated;

-- Painel de moderação/criador: denúncias aguardando avaliação,
-- com motivo, quem denunciou e quem foi denunciado. Só moderador
-- e criador veem; público nunca vê motivo nem quem denunciou.
create or replace function public.listar_denuncias_infiltrado()
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  if not (public.eh_criador() or public.eh_moderador()) then
    raise exception 'So a moderacao e o criador veem as denuncias do jogo.';
  end if;
  return coalesce((
    select jsonb_agg(item order by item->>'criado_em')
    from (
      select jsonb_build_object(
        'id', a.id,
        'motivo', a.motivo,
        'status', a.status,
        'criado_em', a.criado_em,
        'alvo_id', a.alvo_id,
        'alvo_nome', alvo.nome,
        'alvo_usuario', alvo.usuario,
        'denunciante_nome', denunciante.nome,
        'denunciante_usuario', denunciante.usuario,
        'moderador_usuario', moderador.usuario,
        'denuncias_ciclo', (
          select count(distinct x.avaliador_id)
            from public.infiltrado_avaliacoes x
           where x.alvo_id = a.alvo_id and x.tipo = 'denuncia'
             and x.valida and x.ciclo = a.ciclo),
        'bloqueado_ate', (
          select case when b.bloqueado_ate > now()
                      then b.bloqueado_ate else null end
            from public.infiltrado_bloqueios b
           where b.usuario_id = a.alvo_id)
      ) as item
      from public.infiltrado_avaliacoes a
      join public.perfis alvo on alvo.id = a.alvo_id
      join public.perfis denunciante on denunciante.id = a.avaliador_id
      left join public.perfis moderador on moderador.id = a.moderador_id
      where a.tipo = 'denuncia'
        and a.status in ('pendente','avaliada_moderador')
      order by a.criado_em
      limit 200
    ) lista
  ), '[]'::jsonb);
end $$;
grant execute on function public.listar_denuncias_infiltrado()
  to authenticated;

-- Avaliar/decidir: moderador marca que avaliou; só o criador
-- mantém a denúncia ou diz que não vale (sai da contagem e, se
-- cair abaixo de 10, o bloqueio de 24h é levantado).
create or replace function public.decidir_denuncia_infiltrado(
  p_id uuid, p_decisao text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare denuncia record; estado record; total int;
begin
  if p_decisao = 'avaliar' then
    if not (public.eh_criador() or public.eh_moderador()) then
      raise exception 'So a moderacao e o criador avaliam.';
    end if;
    update public.infiltrado_avaliacoes
       set status = 'avaliada_moderador',
           moderador_id = auth.uid(), avaliado_em = now()
     where id = p_id and tipo = 'denuncia'
       and status in ('pendente','avaliada_moderador')
     returning * into denuncia;
    if denuncia.id is null then
      raise exception 'Denuncia nao encontrada.';
    end if;
    return jsonb_build_object('ok', true, 'status', denuncia.status);
  end if;
  if p_decisao not in ('manter','nao_vale') then
    raise exception 'Decisao invalida.';
  end if;
  if not public.eh_criador() then
    raise exception 'So o criador decide a denuncia do jogo.';
  end if;
  select * into denuncia from public.infiltrado_avaliacoes
   where id = p_id and tipo = 'denuncia'
     and status in ('pendente','avaliada_moderador')
   for update;
  if denuncia.id is null then
    raise exception 'Denuncia nao encontrada.';
  end if;
  update public.infiltrado_avaliacoes
     set status = case when p_decisao = 'manter'
                       then 'mantida' else 'nao_vale' end,
         valida = (p_decisao = 'manter'),
         decidido_em = now()
   where id = p_id;
  if p_decisao = 'nao_vale' then
    select * into estado from public.infiltrado_bloqueios
     where usuario_id = denuncia.alvo_id for update;
    if estado.usuario_id is not null
       and estado.bloqueado_ate is not null
       and estado.bloqueado_ate > now()
       and denuncia.ciclo = estado.ciclo then
      select count(distinct avaliador_id) into total
        from public.infiltrado_avaliacoes
       where alvo_id = denuncia.alvo_id and tipo = 'denuncia'
         and valida and ciclo = estado.ciclo;
      if total < 10 then
        update public.infiltrado_bloqueios
           set bloqueado_desde = null, bloqueado_ate = null,
               atualizado_em = now()
         where usuario_id = denuncia.alvo_id;
      end if;
    end if;
  end if;
  return jsonb_build_object('ok', true,
    'status', case when p_decisao = 'manter'
                   then 'mantida' else 'nao_vale' end);
end $$;
grant execute on function public.decidir_denuncia_infiltrado(uuid, text)
  to authenticated;

-- Contagem pública da pasta do criador passa a incluir as
-- denúncias do jogo aguardando avaliação (só o número).
create or replace function public.contar_avaliacao_criador()
returns jsonb language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'post', count(*) filter (where tipo = 'post'),
    'comentario', count(*) filter (where tipo = 'comentario'),
    'curso', count(*) filter (where tipo = 'curso'),
    'louvor', count(*) filter (where tipo = 'louvor'),
    'infiltrado', (select count(*)
                     from public.infiltrado_avaliacoes
                    where tipo = 'denuncia'
                      and status in ('pendente','avaliada_moderador')),
    'total', count(*) + (select count(*)
                           from public.infiltrado_avaliacoes
                          where tipo = 'denuncia'
                            and status in ('pendente','avaliada_moderador')))
  from public.avaliacao_criador;
$$;
grant execute on function public.contar_avaliacao_criador()
  to anon, authenticated;

-- RedeChat: foto e audio da conversa + editar/apagar a propria
-- mensagem (David, 27/12/2026). A midia fica fora do texto
-- (data URI comprimida no aparelho: foto <=720px, audio curto
-- em opus 24kbps); a mensagem leva so o marcador [[RC:...]].
-- So quem participa da conversa ve a midia; so quem enviou
-- cria/apaga. Rodar este bloco uma vez no SQL Editor liga
-- foto/audio de verdade (sem ele o app avisa que falta ligar).
create table if not exists public.mensagens_midias (
  id uuid primary key default gen_random_uuid(),
  remetente_id uuid not null references public.perfis(id) on delete cascade,
  destinatario_id uuid not null references public.perfis(id) on delete cascade,
  tipo text not null check (tipo in ('foto','audio')),
  dados text not null check (char_length(dados) <= 1500000),
  criado_em timestamptz default now(),
  check (remetente_id <> destinatario_id));
alter table public.mensagens_midias enable row level security;
drop policy if exists "ver midia da minha conversa" on public.mensagens_midias;
create policy "ver midia da minha conversa" on public.mensagens_midias
  for select using (auth.uid() in (remetente_id, destinatario_id));
drop policy if exists "enviar midia da conversa" on public.mensagens_midias;
create policy "enviar midia da conversa" on public.mensagens_midias
  for insert with check (auth.uid() = remetente_id
    and public.sem_bloqueio_entre(remetente_id, destinatario_id));
drop policy if exists "apagar minha midia" on public.mensagens_midias;
create policy "apagar minha midia" on public.mensagens_midias
  for delete using (auth.uid() = remetente_id);

-- Editar/apagar a propria mensagem: remetente edita o texto
-- (editada_em marca) e apaga; destinatario continua so
-- marcando lida. O gatilho impede trocar remetente,
-- destinatario ou lida ao editar.
alter table public.mensagens
  add column if not exists editada_em timestamptz;
drop policy if exists "editar minha mensagem" on public.mensagens;
create policy "editar minha mensagem" on public.mensagens
  for update using (auth.uid() = remetente_id)
  with check (auth.uid() = remetente_id);
drop policy if exists "apagar minha mensagem" on public.mensagens;
create policy "apagar minha mensagem" on public.mensagens
  for delete using (auth.uid() = remetente_id);
create or replace function public.proteger_edicao_mensagem()
returns trigger language plpgsql set search_path = public as $$
begin
  if auth.uid() = old.remetente_id and auth.uid() <> old.destinatario_id then
    new.remetente_id := old.remetente_id;
    new.destinatario_id := old.destinatario_id;
    new.lida := old.lida;
    new.criado_em := old.criado_em;
  end if;
  if auth.uid() = old.destinatario_id and auth.uid() <> old.remetente_id then
    new.texto := old.texto;
    new.editada_em := old.editada_em;
    new.remetente_id := old.remetente_id;
    new.destinatario_id := old.destinatario_id;
    new.criado_em := old.criado_em;
  end if;
  return new;
end $$;
drop trigger if exists proteger_edicao_mensagem on public.mensagens;
create trigger proteger_edicao_mensagem
  before update on public.mensagens
  for each row execute function public.proteger_edicao_mensagem();

-- Igreja: km automatico estilo Tinder (David, 28/12/2026).
-- Coordenada marcada por quem cria/edita a igreja; quem abre
-- a aba calcula os km no proprio aparelho. Sem as colunas, o
-- app salva sem elas e o km sai pelo endereco + cidade.
do $$
begin
  if to_regclass('public.igrejas') is not null then
    alter table public.igrejas
      add column if not exists latitude double precision,
      add column if not exists longitude double precision;
  end if;
end $$;
