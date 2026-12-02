-- ===== JEU DE LA RÉDUCTION : à lancer UNE fois dans Supabase > SQL Editor =====
-- Réduction : 1 € (coupe classique) ou 1,50 € (dégradé à blanc). Le serveur décide de tout.
-- Jeu bloqué pour les rendez-vous du 15/12/2026 au 01/01/2027 (offre des fêtes).

alter table bookings
  add column if not exists game_until timestamptz,                    -- fin de la fenêtre de 10 min
  add column if not exists game_tries int not null default 0,         -- essais déjà utilisés (max 2)
  add column if not exists game_play_at timestamptz,                  -- début de la partie en cours
  add column if not exists game_discount numeric(4,2) not null default 0; -- réduction gagnée

-- 1) book : identique à l'ancienne, + ouverture de la fenêtre de jeu (10 min)
create or replace function public.book(p_date date, p_time text, p_name text, p_tel text, p_commune text, p_addr text, p_service text, p_price integer)
returns boolean language plpgsql security definer set search_path to 'public' as $f$
begin
  insert into bookings (slot_date, slot_time, name, tel, commune, addr, service, price, game_until)
  values (p_date, p_time, p_name, p_tel, p_commune, p_addr, p_service, p_price,
    case when p_service like '↳%' or p_date between date '2026-12-15' and date '2027-01-01'
         then null else now() + interval '10 minutes' end);
  begin
    perform net.http_post(
      url := 'https://ntfy.sh',
      body := jsonb_build_object(
        'topic','apprenti-barber-r7k2m9x4q8',
        'title','Nouveau rendez-vous',
        'message', p_name||' - '||p_service||' ('||p_price||' €)'||chr(10)||to_char(p_date,'DD/MM')||' à '||p_time||chr(10)||p_commune,
        'priority',4,
        'tags',jsonb_build_array('scissors')
      )
    );
  exception when others then null;
  end;
  return true;
exception when unique_violation then
  return false;
end $f$;

-- 2) game_start : p_dry=true -> regarde seulement ; p_dry=false -> consomme 1 essai et lance la partie
create or replace function public.game_start(p_date date, p_time text, p_tel text, p_dry boolean default false)
returns jsonb language plpgsql security definer set search_path to 'public' as $f$
declare b bookings; d numeric;
begin
  select * into b from bookings
   where slot_date = p_date and left(slot_time::text,5) = left(p_time,5) and tel = p_tel and service not like '↳%'
   limit 1;
  if not found or b.game_until is null then return jsonb_build_object('ok',false,'reason','none'); end if;
  if now() > b.game_until then return jsonb_build_object('ok',false,'reason','expired'); end if;
  if b.game_discount > 0 then return jsonb_build_object('ok',false,'reason','won'); end if;
  if b.game_tries >= 2 then return jsonb_build_object('ok',false,'reason','tries'); end if;
  d := case when b.service ilike '%dégradé%' then 1.5 else 1 end;
  if not p_dry then
    update bookings set game_tries = game_tries + 1, game_play_at = now() where id = b.id;
  end if;
  return jsonb_build_object('ok',true,'discount',d,'tries_left',2 - b.game_tries - (case when p_dry then 0 else 1 end));
end $f$;

-- 3) game_finish : valide la victoire (30 tuyaux, partie lancée côté serveur, durée plausible >= 25 s)
create or replace function public.game_finish(p_date date, p_time text, p_tel text, p_pipes int)
returns jsonb language plpgsql security definer set search_path to 'public' as $f$
declare b bookings; d numeric;
begin
  select * into b from bookings
   where slot_date = p_date and left(slot_time::text,5) = left(p_time,5) and tel = p_tel and service not like '↳%'
   limit 1;
  if not found or b.game_play_at is null or b.game_discount > 0 then return jsonb_build_object('ok',false); end if;
  if p_pipes < 30 or now() - b.game_play_at < interval '25 seconds' then
    update bookings set game_play_at = null where id = b.id;
    return jsonb_build_object('ok',false);
  end if;
  d := case when b.service ilike '%dégradé%' then 1.5 else 1 end;
  update bookings set game_discount = d, game_play_at = null where id = b.id;
  return jsonb_build_object('ok',true,'discount',d);
end $f$;

grant execute on function public.book(date,text,text,text,text,text,text,integer) to anon, authenticated;
grant execute on function public.game_start(date,text,text,boolean) to anon, authenticated;
grant execute on function public.game_finish(date,text,text,int) to anon, authenticated;
