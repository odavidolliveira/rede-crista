# Rede Cristã — ligar as contas na nuvem (Supabase)

Hoje o site funciona com **conta local** (só neste aparelho). Para a conta ser
**real e persistente entre aparelhos** — a pessoa cria a conta, sai, entra de
outro celular e o perfil continua lá — o site já está preparado para o
**Supabase** (grátis no plano inicial). Falta só você criar o projeto e colar
duas chaves **públicas** no `index.html`.

**Você cria tudo com a sua conta. O Jarvis não tem acesso ao seu projeto,
às senhas dos usuários nem ao banco.** Quem cuida das senhas é o Supabase.

## Passo a passo

### 1. Criar o projeto
1. Entre em https://supabase.com e clique em **Start your project**.
2. Entre com sua conta do **GitHub** (a mesma do site).
3. Clique em **New project**.
4. Nome: `rede-crista`. Região: **South America (São Paulo)** se aparecer.
5. Ele pede uma **senha do banco**: crie uma forte e guarde só pra você.
   **Não mande essa senha pro Jarvis nem cole no site.**
6. Clique em **Create new project** e espere alguns minutos ele ficar pronto.

### 2. Criar as tabelas (colar e executar)
1. No menu da esquerda, abra **SQL Editor** → **New query**.
2. Cole todo o código abaixo e clique em **Run**.

```sql
create table public.perfis (
  id uuid primary key references auth.users(id) on delete cascade,
  nome text not null,
  usuario text unique not null,
  bio text default '',
  foto text default '',
  criado_em timestamptz default now()
);

create table public.publicacoes (
  id uuid primary key default gen_random_uuid(),
  autor_id uuid not null references public.perfis(id) on delete cascade,
  texto text not null check (char_length(texto) <= 2000),
  criado_em timestamptz default now()
);

alter table public.perfis enable row level security;
alter table public.publicacoes enable row level security;

-- Todo mundo pode ver perfis e publicações (é uma rede social)
create policy "perfis visiveis" on public.perfis for select using (true);
create policy "publicacoes visiveis" on public.publicacoes for select using (true);

-- Cada pessoa só mexe no que é dela
create policy "criar meu perfil" on public.perfis for insert with check (auth.uid() = id);
create policy "editar meu perfil" on public.perfis for update using (auth.uid() = id);
create policy "excluir meu perfil" on public.perfis for delete using (auth.uid() = id);
create policy "publicar como eu" on public.publicacoes for insert with check (auth.uid() = autor_id);
create policy "excluir minha publicacao" on public.publicacoes for delete using (auth.uid() = autor_id);
```

### 3. Desligar a confirmação de e-mail (pra começar simples)
1. Menu **Authentication** → **Sign In / Providers** → **Email**.
2. Desligue **Confirm email** e salve.
   (Assim a pessoa cria a conta e já entra. Depois, se quiser, liga de novo —
   o site já avisa pra confirmar pelo e-mail nesse caso.)

### 4. Pegar as chaves públicas e colar no site
1. Menu **Settings** (engrenagem) → **API**.
2. Copie **Project URL** e a chave **anon / public**.
3. No `index.html`, no começo do código, cole nas duas linhas:

```js
const SUPABASE_URL = "https://SEU-PROJETO.supabase.co";
const SUPABASE_ANON_KEY = "SUA-CHAVE-ANON-PUBLICA";
```

Essas duas podem ficar no site, são públicas — quem protege os dados são as
regras do passo 2 (ninguém edita o perfil/publicação do outro, e senha
ninguém vê, nem você, nem o Jarvis).

**NUNCA cole no site nem mande pra ninguém:**
- a chave **service_role** (essa é secreta e manda em tudo);
- a **senha do banco** do passo 1.

Se preferir, você pode mandar **só** a Project URL e a chave anon pro Jarvis
colar no site pra você — são públicas, não dão acesso de dono.

### 5. Testar
1. Abra o site, aba **Perfil**, crie uma conta.
2. Publique uma reflexão, saia da conta.
3. Entre de outro aparelho/navegador com o mesmo e-mail e senha:
   perfil e publicação têm que estar lá.

## Limites honestos
- Plano grátis do Supabase: aguenta bem o começo (centenas de usuários).
  Projeto grátis sem uso por muito tempo pode pausar — é só reativar no painel.
- Login na nuvem é com **e-mail ou @usuário e senha**.
- Esqueci a senha: na tela de entrar, **Esqueci minha senha** envia o link
  de recuperação do Supabase para o e-mail da conta; ao voltar pelo link, o
  site mostra a tela para criar a nova senha.
- Excluir conta pelo site apaga perfil e publicações; o login (e-mail) só
  você apaga no painel: **Authentication → Users**.
- Foto de perfil fica salva como imagem pequena dentro do próprio perfil.

## Progresso dos cursos na nuvem (opcional, recomendado)

A Escola Bíblica já salva o progresso neste aparelho. Para o progresso dos
cursos acompanhar a conta em qualquer aparelho, rode também este código no
**SQL Editor** (pode ser junto com o do passo 2 ou depois, sem apagar nada):

```sql
alter table public.perfis
  add column if not exists cursos_progresso jsonb default '{}'::jsonb;
```

Sem essa coluna, nada quebra: o site tenta salvar na nuvem, não consegue e
mantém o progresso só neste aparelho. Com a coluna, ao entrar na conta o site
junta o progresso do aparelho com o da nuvem e passa a salvar nos dois.

## Cursos da comunidade, anotações e devocional na nuvem (recomendado)

Com conta logada, a pessoa pode **publicar um curso próprio** (título,
descrição e aulas) na Escola Bíblica, e escrever **anotações** ("O que você
entendeu / aprendeu?") no devocional e ao final de cada aula. Sem nuvem, isso
fica salvo neste aparelho. Para os cursos aparecerem **para todo mundo** e as
anotações acompanharem a conta, rode também este código no **SQL Editor**
(pode ser junto com o do passo 2 ou depois, sem apagar nada):

```sql
create table if not exists public.cursos (
  id uuid primary key default gen_random_uuid(),
  autor_id uuid not null references public.perfis(id) on delete cascade,
  titulo text not null check (char_length(titulo) <= 120),
  descricao text default '',
  aulas jsonb not null default '[]'::jsonb,
  criado_em timestamptz default now()
);

alter table public.cursos enable row level security;

-- Todo mundo pode ver e fazer os cursos publicados
create policy "cursos visiveis" on public.cursos for select using (true);

-- Cada pessoa só publica/edita/exclui os próprios cursos
create policy "publicar meu curso" on public.cursos for insert with check (auth.uid() = autor_id);
create policy "editar meu curso" on public.cursos for update using (auth.uid() = autor_id);
create policy "excluir meu curso" on public.cursos for delete using (auth.uid() = autor_id);

-- Anotações pessoais e devocionais lidos acompanham a conta
alter table public.perfis
  add column if not exists anotacoes jsonb default '{}'::jsonb;
alter table public.perfis
  add column if not exists devocional_lidos jsonb default '[]'::jsonb;
```

Sem esse código, nada quebra: anotações e progresso ficam neste aparelho, e
tentar publicar curso na nuvem mostra o aviso de que falta criar a tabela.
Com o código, curso publicado aparece na lista para todos, com o nome e o
@ do autor; só o autor edita ou exclui o próprio curso, e qualquer pessoa
pode fazer o curso com progresso e certificado, igual aos cursos oficiais.

## Login com @usuário (rode este SQL curto)

Para a pessoa entrar com **@usuário ou e-mail**, rode no **SQL Editor**:

```sql
create or replace function public.email_do_usuario(p_usuario text)
returns text language sql security definer set search_path = public, auth as $$
  select u.email from auth.users u
  left join public.perfis p on p.id = u.id
  where lower(coalesce(p.usuario, u.raw_user_meta_data->>'usuario','')) = lower(trim(both '@' from p_usuario))
  limit 1;
$$;
grant execute on function public.email_do_usuario(text) to anon, authenticated;
```

Ela devolve **só o e-mail daquele @ exato** (a tabela de perfis não guarda
e-mail e ninguém lista os e-mails dos outros). Funciona também para contas
criadas antes, porque lê o @ guardado no cadastro. Sem rodar esse SQL, o
login por @ avisa para entrar com o e-mail.

## Arrumar o retorno dos e-mails de confirmação e recuperação de senha (localhost)

Se ao clicar no link do e-mail abrir `localhost:3000`, é a configuração do
projeto — não se muda pelo código do site:

1. No Supabase, menu **Authentication** → **URL Configuration**.
2. Em **Site URL**, coloque: `https://odavidolliveira.github.io/rede-crista/`
3. Em **Redirect URLs**, adicione a mesma: `https://odavidolliveira.github.io/rede-crista/`
4. Salve. Os próximos e-mails de confirmação e de recuperação de senha já
   voltam para o site certo. (Quem já confirmou não precisa confirmar de
   novo; é só entrar. O link de recuperação abre a tela de nova senha.)

## Círculo (amizade mútua)

A aba **Círculo** é a amizade da Rede Cristã: ninguém segue ninguém — uma
pessoa pede, a outra aceita, e aí os dois estão no círculo um do outro.
Para funcionar na nuvem, rode este código no **SQL Editor** (nova consulta,
colar, **Run**):

```sql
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
```

As regras: só os dois envolvidos veem o pedido; só quem pede cria (sempre
como pendente); **só quem recebeu pode aceitar**; qualquer um dos dois pode
cancelar, recusar ou remover do círculo. Sem rodar esse SQL, a aba Círculo
avisa na tela que falta criar a tabela — o resto do site continua normal.

## Círculo interno, pedido de oração e Conversas (rodar uma vez)

Publicações ganham **tipo** (reflexão, pedido de oração, devocional) e
**visibilidade** (todos ou só meu círculo). Post só-círculo **não aparece**
para quem não está no círculo do autor — a regra fica no banco (RLS), não só
na tela. Pedido de oração tem botão "Estou orando" com contador (tabela
`oracoes`). E as **Conversas** privadas usam a tabela `mensagens`: só os dois
envolvidos veem e enviam; ninguém mais lê pelo site.

Rode no **SQL Editor** (nova consulta → colar → Run). É o mesmo código que
está no fim do arquivo `supabase.sql` (seções "Publicacoes com tipo",
"Estou orando" e "Conversas privadas"). Sem rodar: post só-círculo e pedido
de oração ficam bloqueados com aviso (nunca vazam para todo mundo), e a aba
Conversas avisa que falta ligar no banco.

Videoaula e quiz de curso **não** precisam de SQL novo: ficam dentro das
aulas do curso (link do YouTube/Vimeo + perguntas), que já são salvas no banco.

## Foto na publicação (rodar uma vez)

O compositor da Comunidade aceita foto (prévia, remoção antes de publicar,
redimensionada no navegador para no máximo 1080px). A foto fica guardada na
própria publicação, na coluna `foto`. Rode no **SQL Editor** (nova consulta
→ colar → Run):

```sql
alter table public.publicacoes add column if not exists foto text;
```

Sem rodar: publicar com foto é bloqueado com aviso e o texto continua no
compositor (nada se perde); publicar só texto continua normal.

## Amém e comentários nos posts (rodar uma vez)

Todo post (reflexão, devocional e pedido de oração) ganha o botão **Amém**
(no lugar de curtir), com contador, e **comentários**: comentar, ver os
comentários e apagar o próprio. O pedido de oração continua com o botão
"Estou orando" também. Comentário em post só-círculo só aparece para quem
pode ver o post — a regra fica no banco (RLS), não só na tela.

Rode no **SQL Editor** (nova consulta → colar → Run). É o mesmo código que
está no fim do arquivo `supabase.sql` (seções "Botao Amem" e "Comentarios
nos posts"):

```sql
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
```

Sem rodar: o site avisa que falta ligar no banco e o texto do comentário
continua na caixa (nada se perde); o resto do site continua normal.

## Destino da publicação: Comunidade ou Perfil (rodar uma vez)

Ao publicar, a chavinha escolhe **Comunidade** (feed público) ou **Perfil**
(painel privado do perfil, só quem está no círculo vê; não aparece no feed).
No Perfil há o botão azul **Adicionar postagem**, que abre o compositor com
texto e/ou foto. Post de perfil é gravado como só-círculo e a regra abaixo
barra no banco quem está fora do círculo, mesmo se a visibilidade viesse
errada. Rode no **SQL Editor** (nova consulta → colar → Run):

```sql
alter table public.publicacoes add column if not exists destino text not null default 'comunidade' check (destino in ('comunidade','perfil'));
drop policy if exists "publicacoes visiveis" on public.publicacoes;
create policy "publicacoes visiveis" on public.publicacoes for select using (
  (destino = 'comunidade' and visibilidade = 'todos')
  or auth.uid() = autor_id
  or exists (select 1 from public.amizades a where a.status = 'aceita'
    and ((a.solicitante_id = autor_id and a.destinatario_id = auth.uid())
      or (a.destinatario_id = autor_id and a.solicitante_id = auth.uid())))
);
```

Sem rodar: postar no Perfil fica bloqueado com aviso e o texto/foto continuam
no compositor (nada se perde e nada vaza para o feed); postar na Comunidade
continua normal.

## Cronômetros de uso (rodar uma vez — mesmo se já rodou a versão antiga)

O app conta o tempo de uso: um cronômetro do aplicativo (roda em qualquer
aba) e um por aba ao mesmo tempo (Bíblia, Desafio, Cursos, Início e o
resto: Perfil, Conversas e Círculo). Na Bíblia, por exemplo, consome tempo
do app **e** da Bíblia juntos. Pausa quando a página fica oculta. No Perfil
aparece o resumo do ano ("Em 2026": horas de Bíblia, de Desafio, de Cursos,
de Início, do resto e o total do app) e o calendário dia a dia.

**Vários aparelhos na mesma conta somam.** Cada aparelho (celular,
notebook, app instalado) envia só o tempo novo desde a última
sincronização, e a função `somar_tempos` soma esse incremento no total da
conta — um aparelho não sobrescreve o outro, e usar os dois ao mesmo
tempo soma os dois. Cada envio leva um código de lote, então repetir um
envio (por exemplo, ao fechar o app) não conta o tempo duas vezes.

Os totais ficam na coluna `tempos` do perfil. Como o perfil já é público
no site, esses totais também ficam legíveis — é só tempo por aba e por
dia/ano, nada além disso. Rode no **SQL Editor** (nova consulta → colar →
Run), mesmo se você já rodou o código antigo dos cronômetros:

```sql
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
```

Depois de rodar, abra o app logado **em cada aparelho** uma vez: o tempo
que cada um tinha guardado localmente entra somando na conta, e daí em
diante todos mostram o mesmo total.

Sem rodar: os tempos ficam guardados só neste aparelho, o Perfil avisa, e
o incremento pendente não se perde — quando o código for rodado, ele soma
na conta. O resto do site continua normal.

## Notificações (sininho) e recuperação de senha

O sininho no topo mostra avisos de **comentário no seu post, Amém no seu
post, pedido de círculo recebido/aceito, mensagem nova e alguém orando pelo
seu pedido**. Tocar num aviso marca como lido e leva ao post, ao círculo ou
à conversa. Para funcionar na nuvem, rode no **SQL Editor** (nova consulta
→ colar → Run). É o mesmo código da seção "Notificacoes (sininho)" no fim
do arquivo `supabase.sql`:

```sql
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
```

As regras: só o dono lê e marca as próprias notificações como lidas; quem
fez a ação só cria aviso se a ação existir de verdade (comentário, Amém,
oração, pedido/aceite de círculo ou mensagem), para ninguém forjar aviso
para outra pessoa. A chave única impede duplicar o mesmo aviso enquanto ele
estiver não lido. Sem rodar esse SQL, o sininho avisa na tela que falta
ligar as notificações no banco — o resto do site continua normal.

A **recuperação de senha** não precisa de SQL: na tela de entrar, "Esqueci
minha senha" pede o e-mail e o Supabase envia o link. Para o link voltar
para o site (e não para `localhost`), confira a configuração de URL acima:
**Authentication → URL Configuration → Site URL** e **Redirect URLs** com
`https://odavidolliveira.github.io/rede-crista/`.

## Moderação: filtro de imagem, denúncia e bloqueio

O filtro de foto imprópria roda no próprio site (análise de tons de pele no
navegador, sem custo): foto que parece nudez/corpo exposto é barrada antes de
publicar, com aviso do motivo. Limite honesto: não é inteligência artificial
de verdade — pode barrar foto inocente com muita pele (praia, bebê, close de
rosto) e pode deixar passar foto imprópria com pouca pele visível. Por isso
existe a segunda camada: o botão **Denúncia** ao lado de Amém e Comentários.
Cada pessoa denuncia uma vez por post; com **50 denúncias**, o post cai no
automático (marcado como removido, não apagado, para auditoria) e o autor
fica sem poder publicar, com o bloqueio dobrando a cada queda: 24h, 48h,
96h, 192h... Bloqueado pode ler, comentar e conversar; só não publica.
O autor recebe aviso no sininho e vê no perfil/compositor até quando está
bloqueado. Quem denunciou não é exposto.

Rode este SQL (Editor SQL → nova consulta → colar → Run) para ligar no banco:

```sql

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
```

As regras: a queda aos 50 e o bloqueio dobrando acontecem num gatilho
(trigger) dentro do banco, não só na tela; bloqueado não publica nem pela
API; ninguém apaga o próprio bloqueio editando o perfil; post removido some
do feed e do painel (o autor ainda lê o próprio, para auditoria). Sem rodar
esse SQL, o filtro de imagem já funciona no site, mas a denúncia avisa na
tela que falta ligar a moderação no banco.

## Bloqueio de conversa

Na tela da conversa há o botão **Bloquear** (e **Desbloquear** quando já
está bloqueado), com confirmação. Bloquear não é denúncia: é a pessoa
dizendo "não quero mensagem desta conta". Quem foi bloqueado não consegue
mais mandar mensagem para quem bloqueou — a regra vale no banco, não só na
tela —, some da busca de quem bloqueou e não ganha botão de conversa nova
com ela. O histórico da conversa não é apagado: fica guardado, marcado como
bloqueado, e volta a funcionar se desbloquear. Só quem bloqueou vê os
próprios bloqueios; a outra pessoa não fica sabendo pela lista de ninguém.

Rode este SQL (Editor SQL → nova consulta → colar → Run) para ligar no banco:

```sql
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
```

As regras: a tabela `bloqueios` só é lida, criada e apagada por quem
bloqueou; a política de envio de `mensagens` nega mensagem nova se existir
bloqueio em qualquer direção entre os dois (a função `sem_bloqueio_entre`
enxerga o bloqueio mesmo sem expor a lista para quem foi bloqueado). Sem
rodar esse SQL, o site avisa na tela da conversa que o bloqueio vale só
neste aparelho; depois de rodar, os bloqueios feitos no aparelho sobem
sozinhos para a conta.

## Apagar conversa (lixeirinha)

Na lista de conversas e dentro da conversa há uma lixeirinha para apagar a
conversa, com confirmação. Cada um é dono do seu chat: apagar apaga **só
para quem apagou** — a conversa some da lista e do histórico dessa pessoa,
e a outra pessoa continua vendo tudo. Se chegar (ou a pessoa mandar)
mensagem nova depois do apagamento, a conversa reaparece só com as
mensagens novas, igual ao apagar conversa do WhatsApp.

Rode este SQL (Editor SQL → nova consulta → colar → Run) para ligar no banco:

```sql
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
```

As regras: a tabela guarda, para cada conta, até quando ela apagou cada
conversa (`apagado_em`); o site esconde as mensagens até esse momento só
para essa conta. Só o dono vê, cria e atualiza os próprios apagamentos —
ninguém fica sabendo que o outro apagou. Sem rodar esse SQL, o site avisa
na tela da conversa que apagar vale só neste aparelho; depois de rodar, os
apagamentos feitos no aparelho sobem sozinhos para a conta.

## Marca-texto, notas e Diário

Na aba Bíblia, tocar num versículo abre as opções: marcar com cor
(amarelo, verde, azul, rosa) ou desmarcar, escrever a nota do
devocional ligada ao versículo, criar uma imagem do versículo (salvar
ou compartilhar) e **Adicionar ao diário**. A nova aba **Diário**, logo
depois da Bíblia ("Este é seu diário"), guarda as entradas por data —
versículo, referência e nota — e aceita texto livre, editar e apagar.
Marcações, notas e diário são **privados**: só o dono vê. Para salvar
precisa de conta; sem conta o site avisa.

Rode este SQL (Editor SQL → nova consulta → colar → Run) para ligar no banco:

```sql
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
```

As regras: `marcacoes` guarda uma linha por versículo marcado/anotado
de cada conta (livro de 0 a 65, capítulo, versículo, cor e nota);
`diario` guarda as entradas do devocional. Nas duas, só o dono vê,
cria, edita e apaga as próprias — ninguém lê o diário nem as notas de
outra pessoa. Sem rodar esse SQL, o site avisa que marcações, notas e
diário ficam só neste aparelho; depois de rodar, o que foi feito no
aparelho sobe sozinho para a conta. A imagem do versículo é gerada no
próprio navegador (não precisa de banco): Salvar baixa a imagem e
Compartilhar usa o compartilhamento do aparelho quando ele oferece;
senão, salva a imagem e copia o texto, avisando na tela.

## Aba Louvor (música dentro do app)

A aba **Louvor** (ícone de CD com notas musicais) toca hinos clássicos de
licença clara já dentro do app, tem busca por música, pessoa ou @, e quem
é músico publica o próprio louvor (arquivo de áudio até 3 MB ou link
direto mp3/ogg/m4a), que aparece na aba e no perfil dele. O player fica
fixo e continua tocando ao navegar nas outras abas. Só o autor apaga o
louvor dele.

Rode este SQL (Editor SQL → nova consulta → colar → Run) para ligar a
publicação no banco:

```sql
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
```

As regras: leitura pública (todos ouvem, mesmo sem conta); publicar e
apagar só o dono do louvor (`auth.uid() = autor_id`). Sem rodar esse SQL,
a aba toca os hinos clássicos normalmente e avisa na tela, ao tentar
publicar, que falta ligar os louvores no banco — nada é publicado pela
metade. Os hinos clássicos iniciais têm gravação de licença clara com
crédito na faixa (Noite de Paz instrumental de Kevin MacLeod, CC BY 2.0;
Castelo Forte cantado por Gareth Hughes, CC BY-SA 3.0; Graça Maravilhosa
pela Sacred Harp Singing Society, domínio público), porque as gravações
em português da Harpa Cristã encontradas na internet não declaram licença
das gravações.

## Selo de autoria, denúncia de direitos e conquistas

Quem publica curso/aula ou louvor marca o **selo de autoria** ("este
material pertence a mim"): o selo aparece no material com o @ de quem
publicou, e a responsabilidade pelo material fica no @, não no app. Sem
marcar, não publica.

No Louvor, o botão **Denúncia** é para o detentor dos direitos: denunciou,
a faixa **esconde** na hora (não é apagada), quem publicou recebe aviso no
sininho e **reativa com um toque** em "Meus louvores" no perfil, assinando
com o @ dele que o material é dele — sem depender de ninguém aprovar.

As **conquistas** do Desafio e dos jogos ficam na coluna
`perfis.desafio_recorde`: sem ela, elas só existiam no aparelho e pareciam
zerar. Com ela, o site carrega da conta antes de salvar e mescla pelo
maior valor — conquista nunca volta para trás.

Rode este SQL (Editor SQL → nova consulta → colar → Run):

```sql
alter table public.perfis add column if not exists desafio_recorde jsonb default '{}'::jsonb;
alter table public.cursos add column if not exists selo_autoria boolean not null default false;
alter table public.louvores add column if not exists selo_autoria boolean not null default false;
alter table public.louvores add column if not exists oculto boolean not null default false;
alter table public.louvores add column if not exists denuncia_direitos_em timestamptz;
drop policy if exists "ouvir louvores" on public.louvores;
create policy "ouvir louvores" on public.louvores for select
  using (oculto = false or auth.uid() = autor_id);
drop policy if exists "editar meu louvor" on public.louvores;
create policy "editar meu louvor" on public.louvores for update
  using (auth.uid() = autor_id)
  with check (auth.uid() = autor_id);
alter table public.notificacoes drop constraint if exists notificacoes_tipo_check;
alter table public.notificacoes add constraint notificacoes_tipo_check
  check (tipo in ('comentario','amem','oracao','circulo_pedido','circulo_aceito','mensagem','moderacao','louvor_direitos'));
alter table public.notificacoes drop constraint if exists notificacoes_check;
alter table public.notificacoes add constraint notificacoes_check
  check (destinatario_id <> ator_id or tipo in ('moderacao','louvor_direitos'));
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
```

Sem rodar esse SQL, o site degrada com aviso honesto: publicar curso ou
louvor com selo fica bloqueado, a denúncia de direitos avisa que falta
ligar no banco, e as conquistas ficam guardadas neste aparelho (sobem
sozinhas depois que o SQL rodar). O player do YouTube na aba Louvor não
precisa de banco: o vídeo toca incorporado pelo player do próprio YouTube,
sem baixar nada. A busca livre dentro do YouTube exige a chave oficial do
YouTube, que a Rede ainda não tem — por isso o site abre a procura no
YouTube e a pessoa cola o link aqui para tocar dentro do app.

## Editar e apagar post e comentário (lápis e lixeira)

No post da própria pessoa aparecem lápis e lixeira no canto superior
direito, só ícone, sem texto; nos comentários da própria pessoa, o mesmo.
Apagar já era permitido no banco; editar precisa deste SQL. Rode no
Editor SQL → nova consulta → colar → Run, com a tradução automática do
navegador desligada (o código tem que ficar em inglês):

```sql
drop policy if exists "editar minha publicacao" on public.publicacoes;
create policy "editar minha publicacao" on public.publicacoes for update
  using (auth.uid() = autor_id)
  with check (auth.uid() = autor_id);
drop policy if exists "editar meu comentario" on public.comentarios;
create policy "editar meu comentario" on public.comentarios for update
  using (auth.uid() = autor_id)
  with check (auth.uid() = autor_id);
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
```

Sem rodar esse SQL, apagar funciona e editar avisa na tela que falta
ligar no banco, mantendo o texto digitado. Editando, o autor não desfaz
a moderação (post derrubado por denúncias continua derrubado) nem troca
dono ou data do post/comentário.

## Minha pasta de louvores

Para a pasta de louvores guardados acompanhar a conta em qualquer
aparelho, rode uma vez no SQL Editor:

```sql
alter table public.perfis add column if not exists pasta_louvores jsonb default '[]'::jsonb;
```

Sem rodar, a pasta funciona salva neste aparelho e o site avisa na tela.

## Sincronização total entre aparelhos

Para tudo ficar igual no PC e no celular pela conta (quiz dos
cursos, progresso e marcas dos livros, devocionais lidos,
anotações, tema, estilo do chat e volumes do jogo — cursos,
desafio/jogos, pasta, postagens e conversas já sincronizavam),
rode uma vez no SQL Editor o arquivo
`rede-crista-sincronizacao-supabase.sql` que o Muse te passou.
Ele só adiciona colunas/tabela que faltam (sincronização, pasta de
louvores, recorde do desafio e avisos do criador), sem apagar
nada: pode rodar mesmo se parte já tiver sido rodada antes.

Sem rodar, o app funciona normalmente e avisa no perfil; esses
itens ficam salvos neste aparelho até o SQL rodar, e sobem para a
conta na primeira abertura depois disso.

## Limite de 1 mensagem fora do círculo

Quem ainda não está no círculo um do outro pode abrir a conversa com
**uma** mensagem só (compartilhar louvor, curso ou livro no chat conta
como essa uma). Quem recebeu pode responder normalmente; quem começou
só volta a enviar depois que o pedido de círculo for aceito. Apagar a
conversa não zera o limite, e conversa antiga fora do círculo trava
para quem começou, sem apagar histórico nenhum.

A trava já vale na tela do app. Para valer também no banco (ninguém
fura por fora do site), rode uma vez no SQL Editor o arquivo
`rede-crista-limite-mensagem-supabase.sql` que o Muse te passou. Ele
só adiciona uma função e um gatilho na tabela de mensagens, sem
apagar nada, e pode rodar de novo sem problema.
