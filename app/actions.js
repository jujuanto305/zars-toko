'use server'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { createClient } from '../lib/supabase'

const pesan = (path, teks) => redirect(`${path}?pesan=${encodeURIComponent(teks)}`)

export async function daftar(form) {
  const supabase = await createClient()
  const { data, error } = await supabase.auth.signUp({
    email: form.get('email'),
    password: form.get('password'),
    options: {
      data: { nama: form.get('nama'), peran: form.get('peran') },
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback`,
    },
  })
  if (error) pesan('/daftar', error.message)
  if (data.session) redirect('/dashboard')
  pesan('/masuk', 'Cek email Anda untuk konfirmasi akun.')
}

export async function masuk(form) {
  const supabase = await createClient()
  const { error } = await supabase.auth.signInWithPassword({
    email: form.get('email'), password: form.get('password'),
  })
  if (error) pesan('/masuk', 'Email atau kata sandi salah, atau email belum dikonfirmasi.')
  redirect('/dashboard')
}

export async function keluar() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/')
}

export async function tambahProduk(form) {
  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()
  if (!data?.claims) redirect('/masuk')
  const file = form.get('foto')
  let foto = null
  if (file && file.size > 0) {
    const ext = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' }[file.type]
    if (!ext || file.size > 2 * 1024 * 1024) pesan('/dashboard', 'Foto harus JPG, PNG, atau WebP, maksimal 2 MB.')
    foto = `${data.claims.sub}/${Date.now()}.${ext}`
    const { error } = await supabase.storage.from('produk').upload(foto, file, { contentType: file.type })
    if (error) pesan('/dashboard', 'Foto gagal diunggah.')
  }
  const { error } = await supabase.from('products').insert({
    nama: form.get('nama'), harga: Number(form.get('harga')), stok: Number(form.get('stok')), foto,
  })
  if (error) pesan('/dashboard', 'Produk gagal disimpan.')
  revalidatePath('/')
  revalidatePath('/dashboard')
  pesan('/dashboard', 'Produk ditambahkan.')
}

export async function hapusProduk(form) {
  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()
  const uid = data?.claims?.sub
  if (!uid) redirect('/masuk')

  const id = Number(form.get('id'))
  if (!Number.isInteger(id) || id <= 0) pesan('/dashboard', 'Produk tidak valid.')

  const { data: produk } = await supabase
    .from('products')
    .select('id, foto')
    .eq('id', id)
    .eq('seller_id', uid)
    .maybeSingle()

  if (!produk) pesan('/dashboard', 'Produk tidak ditemukan atau bukan milik Anda.')

  const { error } = await supabase
    .from('products')
    .delete()
    .eq('id', id)
    .eq('seller_id', uid)

  if (error) pesan('/dashboard', 'Produk gagal dihapus.')

  if (produk.foto) {
    await supabase.storage.from('produk').remove([produk.foto])
  }

  revalidatePath('/')
  revalidatePath('/dashboard')
  revalidatePath(`/produk/${id}`)
  pesan('/dashboard', 'Produk berhasil dihapus.')
}
