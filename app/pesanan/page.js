import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '../../lib/supabase'
import { konfirmasi, kirimUlang, batalkan } from './actions'

export default async function Pesanan({ searchParams }) {
  const { pesan } = await searchParams
  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()
  const uid = data?.claims?.sub
  if (!uid) redirect('/masuk')
  const { data: orders } = await supabase.from('orders').select().order('created_at', { ascending: false })

  const tombol = (aksi, id, teks) => <form action={aksi}><input type="hidden" name="id" value={id} /><button>{teks}</button></form>

  return <>
    <h1>Pesanan</h1>
    <Link href="/dashboard">Kembali ke dashboard</Link>
    {pesan && <p role="alert">{pesan}</p>}
    {!orders?.length && <p>Belum ada pesanan.</p>}
    <ul>{orders?.map(o => <li key={o.id}>
      <b>ZR-{o.id}</b> {o.nama_produk}, Rp{o.harga.toLocaleString('id-ID')}{' '}<span className={'badge ' + o.status}>{o.status}</span>
      {o.buyer_id === uid && o.status === 'menunggu' && <p>Transfer ke: {process.env.INFO_TRANSFER}</p>}
      {o.seller_id === uid && <p>Pembeli: {o.nama_pembeli}</p>}
      {o.seller_id === uid && o.status === 'menunggu' && <>
        {tombol(konfirmasi, o.id, 'Uang sudah masuk')}
        {tombol(batalkan, o.id, 'Batalkan')}
      </>}
      {o.seller_id === uid && o.status === 'dibayar' && tombol(kirimUlang, o.id, 'Kirim ulang bukti')}
    </li>)}</ul>
  </>
}
