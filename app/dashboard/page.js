import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '../../lib/supabase'
import { tambahProduk } from '../actions'
import { beli } from '../pesanan/actions'
import { mulaiChat } from '../chat/actions'

export default async function Dashboard({ searchParams }) {
  const { pesan } = await searchParams
  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()
  const id = data?.claims?.sub
  if (!id) redirect('/masuk')

  const { data: profil } = await supabase.from('profiles').select('nama, peran').eq('id', id).single()
  const penjual = profil?.peran === 'penjual'
  let query = supabase.from('products').select().order('created_at', { ascending: false })
  if (penjual) query = query.eq('seller_id', id)
  const { data: produk } = await query
  const urlFoto = f => f ? supabase.storage.from('produk').getPublicUrl(f).data.publicUrl : null
  const kirim = (aksi, pid, teks, kelas) => <form action={aksi}><input type="hidden" name="id" value={pid} /><button className={kelas}>{teks}</button></form>

  return <>
    <h1>Halo, {profil?.nama}</h1>
    {pesan && <p role="alert">{pesan}</p>}
    {penjual && <section className="panel">
      <h2>Tambah produk</h2>
      <form action={tambahProduk}>
        <input name="nama" placeholder="Nama produk" required />
        <input name="harga" type="number" min="1" placeholder="Harga (Rp)" required />
        <input name="stok" type="number" min="0" placeholder="Stok" required />
        <input name="foto" type="file" accept="image/jpeg,image/png,image/webp" />
        <small>Foto JPG, PNG, atau WebP, maksimal 2 MB.</small>
        <button>Simpan produk</button>
      </form>
    </section>}
    <h2>{penjual ? 'Produk saya' : 'Koleksi'}</h2>
    {!produk?.length && <p>Belum ada produk.</p>}
    <ul className="grid">{produk?.map(p => {
      const f = urlFoto(p.foto)
      return <li key={p.id} className="kartu">
        <Link href={`/produk/${p.id}`} className="kartu-link" aria-label={`Lihat detail ${p.nama}`}>
          {f ? <img className="foto" src={f} alt={p.nama} loading="lazy" /> : <div className="foto">{p.nama.slice(0, 1).toUpperCase()}</div>}
        </Link>
        <div className="isi">
          <h3><Link href={`/produk/${p.id}`} className="kartu-judul">{p.nama}</Link></h3>
          <span className="harga">Rp{p.harga.toLocaleString('id-ID')}</span>
          <small>{p.stok > 0 ? `Stok ${p.stok}` : 'Stok habis'}</small>
          {!penjual && (
            <div className="aksi">
              {p.stok > 0 && kirim(beli, p.id, 'Beli')}
              {kirim(mulaiChat, p.id, 'Chat', 'secondary')}
            </div>
          )}
        </div>
      </li>
    })}</ul>
  </>
}
