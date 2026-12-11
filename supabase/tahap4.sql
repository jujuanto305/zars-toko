alter table public.products add column if not exists foto text;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('produk', 'produk', true, 2097152, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

drop policy if exists "penjual unggah foto" on storage.objects;
create policy "penjual unggah foto" on storage.objects for insert to authenticated
  with check (bucket_id = 'produk' and (storage.foldername(name))[1] = auth.uid()::text
    and exists (select 1 from public.profiles where id = auth.uid() and peran = 'penjual'));

drop policy if exists "penjual hapus foto sendiri" on storage.objects;
create policy "penjual hapus foto sendiri" on storage.objects for delete to authenticated
  using (bucket_id = 'produk' and (storage.foldername(name))[1] = auth.uid()::text);