'use server'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { createClient } from '../../lib/supabase'

export async function mulaiChat(form) {
  const supabase = await createClient()
  const { data: auth } = await supabase.auth.getClaims()
  if (!auth?.claims) {
    redirect('/daftar?pesan=' + encodeURIComponent('Silakan daftar atau masuk terlebih dahulu untuk chat dengan penjual.'))
  }
  const { data, error } = await supabase.rpc('mulai_chat', { p_produk: Number(form.get('id')) })
  if (error) redirect('/dashboard?pesan=' + encodeURIComponent(error.message))
  redirect(`/chat/${data}`)
}

export async function kirimPesan(form) {
  const supabase = await createClient()
  const id = Number(form.get('id'))
  const isi = String(form.get('isi')).trim()
  if (isi) await supabase.from('messages').insert({ conversation_id: id, isi })
  revalidatePath(`/chat/${id}`)
}
