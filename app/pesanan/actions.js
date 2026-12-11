'use server'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { createClient } from '../../lib/supabase'
import { kirimBukti } from '../../lib/email'

const ke = teks => redirect(`/pesanan?pesan=${encodeURIComponent(teks)}`)

export async function beli(form) {
  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()
  if (!data?.claims) {
    redirect('/daftar?pesan=' + encodeURIComponent('Silakan daftar atau masuk terlebih dahulu untuk memesan produk.'))
  }
  const { error } = await supabase.rpc('buat_pesanan', { p_produk: Number(form.get('id')) })
  if (error) ke(error.message)
  revalidatePath('/')
  revalidatePath('/dashboard')
  ke('Pesanan dibuat. Silakan transfer.')
}

async function emailkan(supabase, id) {
  const { data } = await supabase.auth.getClaims()
  const { data: o } = await supabase.from('orders').select()
    .eq('id', id).eq('seller_id', data?.claims?.sub).eq('status', 'dibayar').single()
  return o ? kirimBukti(o) : false
}

export async function konfirmasi(form) {
  const supabase = await createClient()
  const id = Number(form.get('id'))
  const { error } = await supabase.rpc('ubah_pesanan', { p_id: id, p_status: 'dibayar' })
  if (error) ke(error.message)
  ke(await emailkan(supabase, id) ? 'Dikonfirmasi, bukti terkirim.' : 'Dikonfirmasi, tapi email gagal. Cek terminal.')
}

export async function kirimUlang(form) {
  const supabase = await createClient()
  ke(await emailkan(supabase, Number(form.get('id'))) ? 'Bukti terkirim.' : 'Email gagal. Cek terminal.')
}

export async function batalkan(form) {
  const supabase = await createClient()
  const { error } = await supabase.rpc('ubah_pesanan', { p_id: Number(form.get('id')), p_status: 'batal' })
  revalidatePath('/')
  revalidatePath('/dashboard')
  ke(error ? error.message : 'Pesanan dibatalkan.')
}
