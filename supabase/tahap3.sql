create table public.conversations (
  id bigint generated always as identity primary key,
  product_id bigint references public.products on delete set null,
  buyer_id uuid not null references public.profiles on delete cascade,
  seller_id uuid not null references public.profiles on delete cascade,
  created_at timestamptz not null default now(),
  unique (product_id, buyer_id)
);
create table public.messages (
  id bigint generated always as identity primary key,
  conversation_id bigint not null references public.conversations on delete cascade,
  sender_id uuid not null default auth.uid() references public.profiles on delete cascade,
  isi text not null check (char_length(isi) between 1 and 1000),
  created_at timestamptz not null default now()
);
alter table public.conversations enable row level security;
alter table public.messages enable row level security;
revoke all on public.conversations, public.messages from anon, authenticated;
grant select on public.conversations to authenticated;
grant select, insert on public.messages to authenticated;

create policy "lihat chat sendiri" on public.conversations for select to authenticated
  using (buyer_id = auth.uid() or seller_id = auth.uid());
create policy "lihat pesan chat sendiri" on public.messages for select to authenticated
  using (exists (select 1 from public.conversations c where c.id = conversation_id
    and (c.buyer_id = auth.uid() or c.seller_id = auth.uid())));
create policy "kirim pesan chat sendiri" on public.messages for insert to authenticated
  with check (sender_id = auth.uid() and exists (select 1 from public.conversations c
    where c.id = conversation_id and (c.buyer_id = auth.uid() or c.seller_id = auth.uid())));

create function public.mulai_chat(p_produk bigint) returns bigint
language plpgsql security definer set search_path = '' as $$
declare p public.products; cid bigint;
begin
  if not exists (select 1 from public.profiles where id = auth.uid() and peran = 'pembeli') then
    raise exception 'Hanya pembeli yang bisa memulai chat'; end if;
  select * into p from public.products where id = p_produk;
  if p.id is null then raise exception 'Produk tidak ditemukan'; end if;
  insert into public.conversations (product_id, buyer_id, seller_id)
  values (p.id, auth.uid(), p.seller_id)
  on conflict (product_id, buyer_id) do nothing;
  select id into cid from public.conversations where product_id = p.id and buyer_id = auth.uid();
  return cid;
end $$;
revoke execute on function public.mulai_chat(bigint) from public, anon;
grant execute on function public.mulai_chat(bigint) to authenticated;
