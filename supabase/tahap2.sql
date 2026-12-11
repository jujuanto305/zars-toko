create table public.orders (
  id bigint generated always as identity primary key,
  product_id bigint references public.products on delete set null,
  buyer_id uuid not null references public.profiles on delete cascade,
  seller_id uuid not null references public.profiles on delete cascade,
  nama_produk text not null,
  harga integer not null,
  nama_pembeli text not null,
  email_pembeli text not null,
  status text not null default 'menunggu' check (status in ('menunggu','dibayar','batal')),
  created_at timestamptz not null default now()
);
alter table public.orders enable row level security;
revoke all on public.orders from anon, authenticated;
grant select on public.orders to authenticated;
create policy "lihat pesanan sendiri" on public.orders for select to authenticated
  using (buyer_id = auth.uid() or seller_id = auth.uid());

-- Pesanan hanya bisa dibuat/diubah lewat fungsi berikut
create function public.buat_pesanan(p_produk bigint) returns void
language plpgsql security definer set search_path = '' as $$
declare p public.products; n text;
begin
  select nama into n from public.profiles where id = auth.uid() and peran = 'pembeli';
  if n is null then raise exception 'Hanya pembeli yang bisa memesan'; end if;
  update public.products set stok = stok - 1 where id = p_produk and stok > 0 returning * into p;
  if p.id is null then raise exception 'Stok habis'; end if;
  insert into public.orders (product_id, buyer_id, seller_id, nama_produk, harga, nama_pembeli, email_pembeli)
  values (p.id, auth.uid(), p.seller_id, p.nama, p.harga, n,
    (select email from auth.users where id = auth.uid()));
end $$;

create function public.ubah_pesanan(p_id bigint, p_status text) returns void
language plpgsql security definer set search_path = '' as $$
declare o public.orders;
begin
  update public.orders set status = p_status
  where id = p_id and seller_id = auth.uid() and status = 'menunggu' returning * into o;
  if o.id is null then raise exception 'Pesanan tidak bisa diubah'; end if;
  if p_status = 'batal' then
    update public.products set stok = stok + 1 where id = o.product_id;
  end if;
end $$;

revoke execute on function public.buat_pesanan(bigint), public.ubah_pesanan(bigint, text) from public, anon;
grant execute on function public.buat_pesanan(bigint), public.ubah_pesanan(bigint, text) to authenticated;
