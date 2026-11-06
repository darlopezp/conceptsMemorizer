-- Separa las tarjetas y el ranking por certamen en una base que ya tenía schema.sql aplicado.
-- Pegar completo en el SQL Editor de Supabase y ejecutar una vez. En una base nueva basta con schema.sql.
--
-- Lo que ya existe (tarjetas de la comunidad y puntajes) queda en el certamen 1, que es al que pertenecía.

alter table cards add column exam smallint not null default 1 check (exam between 1 and 9);
alter table base_cards add column exam smallint not null default 1 check (exam between 1 and 9);

-- tarjetas predefinidas del certamen 2 (src/data/seed.ts): cuentan para su propio ranking global
insert into base_cards (id, exam)
select id, 2 from unnest(array[
  'c2-categorias-infraccion', 'c2-ejemplo-por-categoria', 'c2-infracciones-leves', 'c2-infracciones-graves',
  'c2-infracciones-gravisimas', 'c2-ley-sin-dientes', 'c2-subsanar', 'c2-dato-sensible-ppt',
  'c2-sensibles-tres-grupos', 'c2-sensible-que-cambio', 'c2-atenuantes-agravantes', 'c2-criterio-agencia',
  'c2-compra-base-datos', 'c2-dato-personal-ppt', 'c2-identificada-identificable', 'c2-geolocalizacion',
  'c2-geolocalizacion-requisitos', 'c2-principios-nombres', 'c2-principios-contenido',
  'c2-principios-infracciones', 'c2-responsable-ppt', 'c2-encargado-ppt', 'c2-responsable-encargado',
  'c2-salud-perfil-biologico', 'c2-cookies', 'c2-principios-ley-publicada', 'c2-ambito-21719',
  'c2-derechos-titular', 'c2-deberes-responsable'
]) as id
on conflict (id) do update set exam = excluded.exam;

-- las vistas se rehacen enteras para no depender de qué migraciones anteriores se aplicaron
drop view if exists community_cards;
drop view if exists leaderboard;

create view community_cards as
  select c.id, c.title, c.source, c.grp as "group", c.text, p.nick as author, c.created_at, c.exam
  from cards c
  join players p on p.id = c.author;

-- una fila por jugador, tipo de tarjeta (base o comunidad) y certamen
create view leaderboard as
  select
    p.nick,
    s.community,
    round(sum(s.mastery) * 100)::int as points,
    (count(*) filter (where s.mastered))::int as mastered,
    sum(s.passes)::int as passes,
    max(s.updated_at) as updated_at,
    -- una palabra son 5 caracteres; sin tiempo medido no hay velocidad
    coalesce(round(sum(s.typed) / 5.0 / nullif(sum(s.ms) / 60000.0, 0)), 0)::int as wpm,
    coalesce(round(100.0 * sum(s.typed) / nullif(sum(s.typed) + sum(s.errors), 0), 1), 0)::float8 as accuracy,
    sum(s.typed)::int as typed,
    coalesce(c.exam, b.exam, 1)::int as exam
  from scores s
  join players p on p.id = s.player
  left join cards c on c.id = s.card_id
  left join base_cards b on b.id = s.card_id
  group by p.id, p.nick, s.community, coalesce(c.exam, b.exam, 1);

grant select on community_cards, leaderboard to anon;

create or replace function publish_card(p_id uuid, p_secret uuid, p_card jsonb) returns void
language plpgsql security definer set search_path = public as $$
declare
  v_id text := p_card->>'id';
begin
  perform check_player(p_id, p_secret);
  if exists (select 1 from base_cards where id = v_id) then
    raise exception 'base_card';
  end if;
  -- a new wording is a new challenge: nobody keeps points earned on the old one
  delete from scores
  where card_id = v_id
    and exists (select 1 from cards where id = v_id and author = p_id and text <> p_card->>'text');
  insert into cards (id, author, title, source, grp, text, exam)
  values (
    v_id, p_id, p_card->>'title', coalesce(p_card->>'source', ''), coalesce(p_card->>'group', ''), p_card->>'text',
    coalesce((p_card->>'exam')::smallint, 1)
  )
  on conflict (id) do update
    set title = excluded.title, source = excluded.source, grp = excluded.grp, text = excluded.text, exam = excluded.exam
    where cards.author = p_id;
  if not found then
    raise exception 'not_author';
  end if;
end $$;

notify pgrst, 'reload schema';
