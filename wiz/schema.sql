-- WIZ Order database. Paste all of this into Supabase > SQL Editor and press Run, once.

create table if not exists settings (
  id int primary key default 1 check (id = 1),
  service int not null default 700,        -- WIZ service fee per order
  fee_s int not null default 0,            -- light item
  fee_m int not null default 800,          -- medium item
  fee_l int not null default 2300,         -- heavy item
  bulk jsonb not null default '[{"min":3,"off":5},{"min":6,"off":8}]'::jsonb,  -- % off for bigger orders
  wholesale_min int not null default 10,   -- from this many items, invite shops to ask for wholesale prices
  bag_close date,                          -- when orders close for the next bag to Addis
  bag_note text not null default '',
  pay_info text not null default '',       -- how buyers pay the deposit, shown after they order
  partners jsonb not null default '[]'::jsonb,  -- partner shops in Addis
  markets jsonb not null default '[
    {"id":"th","name":"Thailand","am":"ታይላንድ","cur":"THB","mult":7.75,"delivery":500,"open":true,"shops":["LazMall on Lazada","Shopee Mall","Shein"]},
    {"id":"cn","name":"China","am":"ቻይና","cur":"CNY","mult":0,"delivery":0,"open":false,"shops":["Taobao","Tmall","1688"]},
    {"id":"ae","name":"Dubai","am":"ዱባይ","cur":"AED","mult":0,"delivery":0,"open":false,"shops":["Amazon.ae","Noon","Namshi"]}
  ]'::jsonb
);
insert into settings (id) values (1) on conflict do nothing;

create table if not exists orders (
  id bigserial primary key,
  code text unique not null,
  created_at timestamptz not null default now(),
  name text, phone text, city text,
  market text not null default 'th',
  items jsonb not null,                    -- [{shop, link, price, qty, size}]
  item_count int not null default 1,
  currency text,
  estimate int,
  final_price int,
  deposit_paid boolean not null default false,
  step int not null default 0 check (step between 0 and 4),
  note text default ''
);

create table if not exists photos (
  id bigserial primary key,
  code text not null references orders(code) on delete cascade,
  step int not null,
  path text not null,
  created_at timestamptz not null default now()
);

-- Only people listed here can see and manage orders (you).
create table if not exists admins (user_id uuid primary key);
create or replace function is_admin() returns boolean
language sql stable security definer set search_path = public
as $$ select exists (select 1 from admins where user_id = auth.uid()) $$;

alter table settings enable row level security;
alter table orders   enable row level security;
alter table photos   enable row level security;
alter table admins   enable row level security;

create policy "anyone reads prices" on settings for select using (true);
create policy "admin edits prices"  on settings for update using (public.is_admin());

-- Buyers can only create a new order. They can't read or change anyone's orders.
create policy "buyers create orders" on orders for insert to anon, authenticated
  with check (step = 0 and final_price is null and deposit_paid = false and coalesce(note,'') = ''
              and jsonb_typeof(items) = 'array' and jsonb_array_length(items) between 1 and 30);
create policy "admin reads orders"   on orders for select using (public.is_admin());
create policy "admin edits orders"   on orders for update using (public.is_admin());
create policy "admin deletes orders" on orders for delete using (public.is_admin());

create policy "admin manages photos" on photos for all using (public.is_admin()) with check (public.is_admin());

-- Tracking: a buyer with the code sees the item's progress and photos, never names or phone numbers.
create or replace function track(p_code text) returns json
language sql stable security definer set search_path = public
as $$
  select json_build_object(
    'code', o.code, 'market', o.market, 'item_count', o.item_count,
    'items', (select json_agg(json_build_object('shop', i->>'shop', 'qty', (i->>'qty')::int)) from jsonb_array_elements(o.items) i),
    'created_at', o.created_at, 'step', o.step,
    'final_price', o.final_price, 'note', o.note,
    'photos', coalesce((select json_agg(json_build_object('step', p.step, 'path', p.path) order by p.created_at)
                        from photos p where p.code = o.code), '[]'::json))
  from orders o where o.code = upper(trim(p_code))
$$;
grant execute on function track(text) to anon, authenticated;

-- Photo storage: anyone with the link can view a photo; only you can upload or delete.
insert into storage.buckets (id, name, public) values ('photos', 'photos', true) on conflict do nothing;
create policy "admin uploads photos" on storage.objects for insert to authenticated
  with check (bucket_id = 'photos' and public.is_admin());
create policy "admin deletes photos" on storage.objects for delete to authenticated
  using (bucket_id = 'photos' and public.is_admin());

-- Dec 12: payment QR picture on the desk, and tracking shows whether the deposit is paid.
alter table settings add column if not exists pay_qr text not null default '';
-- track() now also returns estimate and deposit_paid (see the live function).

-- Dec 12: professional tracking. Each order keeps the time it reached each step,
-- and the time it last changed, so buyers see dates like a courier app.
alter table public.orders add column if not exists step_times jsonb default '{}'::jsonb;
alter table public.orders add column if not exists updated_at timestamptz default now();
create or replace function public.orders_stamp() returns trigger language plpgsql set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    new.step_times := jsonb_build_object('0', now());
    new.updated_at := now();
  else
    if new.step is distinct from old.step then
      new.step_times := coalesce(old.step_times, '{}'::jsonb) || jsonb_build_object(new.step::text, now());
    else
      new.step_times := old.step_times;
    end if;
    new.updated_at := now();
  end if;
  return new;
end $$;
drop trigger if exists orders_stamp on public.orders;
create trigger orders_stamp before insert or update on public.orders for each row execute function public.orders_stamp();
-- track(p_code) also returns step_times and updated_at (the later of the order and its newest photo).

-- Dec 16: buyers can type the transaction number of their deposit (telebirr or bank).
-- It is saved on the order. You check it in your app and press Mark paid on the desk.
alter table public.orders add column if not exists pay_ref text not null default '' check (char_length(pay_ref) <= 40);
create or replace function public.submit_pay_ref(p_code text, p_ref text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if char_length(trim(coalesce(p_ref,''))) not between 4 and 40 then raise exception 'bad number'; end if;
  update public.orders set pay_ref = trim(p_ref)
   where code = upper(trim(p_code)) and deposit_paid = false and final_price is not null;
  if not found then raise exception 'order not open for payment'; end if;
end $$;
revoke all on function public.submit_pay_ref(text, text) from public;
grant execute on function public.submit_pay_ref(text, text) to anon, authenticated;
-- track(p_code) also returns pay_ref.

-- Dec 17: buyer reviews. A buyer can review an order once it reaches Ready (step 4).
-- A review shows on the shop only after staff approve it on the desk. Buyers never read the table directly.
create table public.reviews (
  id bigint generated always as identity primary key,
  code text not null unique references public.orders(code) on delete cascade,
  stars smallint not null check (stars between 1 and 5),
  body text not null default '' check (char_length(body) <= 300),
  name text not null default '' check (char_length(name) <= 40),
  approved boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.reviews enable row level security;
revoke all on public.reviews from anon;
create policy reviews_staff_select on public.reviews for select to authenticated using ((select public.is_admin()));
create policy reviews_staff_update on public.reviews for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy reviews_staff_delete on public.reviews for delete to authenticated using ((select public.is_admin()));
-- submit_review(code, stars, text, name): only for a delivered order; once approved it is locked.
-- list_reviews(): approved reviews only, newest 40, with the shops of that order. No phone, no code.
-- track(p_code) also returns review: {stars, approved}.
-- The full function bodies are in the live database (Supabase > Database > Functions).
