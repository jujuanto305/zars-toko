create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  nama text not null,
  peran text not null check (peran in ('pembeli','penjual'))
);
create table public.products (
  id bigint generated always as identity primary key,
  seller_id uuid not null default auth.uid() references public.profiles on delete cascade,
  nama text not null,
  harga integer not null check (harga > 0),
  stok integer not null check (stok >= 0),
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
alter table public.products enable row level security;

revoke all on public.profiles, public.products from anon, authenticated;
grant select on public.profiles to authenticated;
grant select on public.products to anon, authenticated;
grant insert, update, delete on public.products to authenticated;

create policy "lihat profil sendiri" on public.profiles for select to authenticated
  using (id = auth.uid());
create policy "semua lihat produk" on public.products for select using (true);
create policy "penjual tambah produk" on public.products for insert to authenticated
  with check (seller_id = auth.uid() and exists
    (select 1 from public.profiles where id = auth.uid() and peran = 'penjual'));
create policy "penjual ubah produknya" on public.products for update to authenticated
  using (seller_id = auth.uid()) with check (seller_id = auth.uid());
create policy "penjual hapus produknya" on public.products for delete to authenticated
  using (seller_id = auth.uid());

-- Profil dibuat otomatis saat akun didaftarkan
create function public.buat_profil() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, nama, peran) values (
    new.id,
    coalesce(new.raw_user_meta_data->>'nama', 'Pengguna'),
    case when new.raw_user_meta_data->>'peran' = 'penjual' then 'penjual' else 'pembeli' end
  );
  return new;
end $$;
create trigger saat_daftar after insert on auth.users
  for each row execute function public.buat_profil();
