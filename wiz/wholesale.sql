-- WIZ: sellers say whether an item can be sold wholesale (10+ pieces to a shop).
-- Run this before the site code that reads "wholesale" goes live. Every item starts as "yes", so nothing changes for buyers.

-- 1. The new column on products.
alter table public.products add column if not exists wholesale boolean not null default true;

-- 2. Sellers save it with their item (same checks as before, plus this one yes/no).
create or replace function public.seller_save_product(p jsonb) returns bigint
language plpgsql security definer set search_path = '' as $function$
declare uid uuid := (select auth.uid()); st public.sellers; pid bigint := nullif(p->>'id','')::bigint;
  v_en text := btrim(coalesce(p->>'en','')); v_am text := btrim(coalesce(p->>'am',''));
  v_price numeric := nullif(p->>'price','')::numeric; v_size text := coalesce(p->>'size','s'); v_cat text := coalesce(p->>'cat','');
  v_img text := btrim(coalesce(p->>'img','')); v_colors jsonb := coalesce(p->'colors','[]'::jsonb); v_sizes jsonb := coalesce(p->'sizes','[]'::jsonb);
  v_ws boolean := coalesce((p->>'wholesale')::boolean, true);
  prefix text;
begin
  if uid is null then raise exception 'Please sign in first'; end if;
  select s.* into st from public.sellers s join public.seller_accounts a on a.seller_id = s.id where a.owner = uid;
  if not found then raise exception 'Apply to sell first'; end if;
  if st.status <> 'approved' then raise exception 'You can add items once your shop is approved'; end if;
  if char_length(v_en) < 3 or char_length(v_en) > 120 or char_length(v_am) > 120 then raise exception 'Item name: 3 to 120 letters'; end if;
  if v_price is null or v_price <= 0 or v_price > 1000000 then raise exception 'Please check the price'; end if;
  if v_size not in ('s','m','l') then raise exception 'Please pick the weight'; end if;
  if v_cat not in ('dress','set','sleep','beauty','bag','shoes','sport','other') then raise exception 'Please pick a category'; end if;
  prefix := 'https://bbkzuzbkrxpvgunhigao.supabase.co/storage/v1/object/public/photos/sellers/' || uid::text || '/';
  if left(v_img, char_length(prefix)) <> prefix or v_img like '%..%' then raise exception 'Please add a photo of the item'; end if;
  if jsonb_typeof(v_colors) <> 'array' or jsonb_typeof(v_sizes) <> 'array' or jsonb_array_length(v_colors) > 20 or jsonb_array_length(v_sizes) > 20
     or exists (select 1 from jsonb_array_elements(v_colors || v_sizes) e where jsonb_typeof(e) <> 'string' or char_length(e #>> '{}') not between 1 and 30)
  then raise exception 'Please check the colours and sizes'; end if;
  if pid is null then
    if (select count(*) from public.products where seller_id = st.id) >= 300 then raise exception 'You have the most items allowed for now'; end if;
    insert into public.products (seller_id, market, shop, store, brand, en, am, price, size, cat, img, link, colors, sizes, soldout, photos, active, review, sort, wholesale)
    values (st.id, 'th', 'WIZ seller', st.name, '', v_en, v_am, v_price, v_size, v_cat, v_img, '', v_colors, v_sizes, '[]', false, true, 'pending', 1000, v_ws)
    returning id into pid;
  else
    update public.products set en = v_en, am = v_am, price = v_price, size = v_size,
      cat = v_cat, img = v_img, colors = v_colors, sizes = v_sizes, wholesale = v_ws,
      store = st.name, review = 'pending', review_note = ''
    where id = pid and seller_id = st.id;
    if not found then raise exception 'Item not found'; end if;
  end if;
  return pid;
end $function$;

-- 3. The seller's item list returns it too.
create or replace function public.seller_products() returns setof jsonb
language sql stable security definer set search_path = '' as $function$
  select jsonb_build_object('id', p.id, 'en', p.en, 'am', p.am, 'price', p.price, 'size', p.size, 'cat', p.cat, 'img', p.img,
    'colors', p.colors, 'sizes', p.sizes, 'wholesale', p.wholesale, 'active', p.active, 'review', p.review, 'review_note', p.review_note, 'updated_at', p.updated_at)
  from public.products p join public.seller_accounts a on a.seller_id = p.seller_id
  where a.owner = (select auth.uid()) order by p.id desc;
$function$;
