import Link from 'next/link'
import { notFound } from 'next/navigation'
import { createClient } from '../../../lib/supabase'
import { beli } from '../../pesanan/actions'
import { mulaiChat } from '../../chat/actions'

export async function generateMetadata({ params }) {
  const { id } = await params
  const supabase = await createClient()
  const { data: produk } = await supabase.from('products').select('nama').eq('id', id).maybeSingle()
  return {
    title: produk ? `${produk.nama} — ZAR’S Fashion` : 'Produk — ZAR’S Fashion',
  }
}

export default async function DetailProduk({ params }) {
  const { id } = await params
  const supabase = await createClient()
  const { data: produk } = await supabase
    .from('products')
    .select('id, nama, harga, stok, foto, created_at')
    .eq('id', id)
    .maybeSingle()

  if (!produk) notFound()

  const { data: auth } = await supabase.auth.getClaims()
  const uid = auth?.claims?.sub
  let penjual = false
  if (uid) {
    const { data: profil } = await supabase.from('profiles').select('peran').eq('id', uid).single()
    penjual = profil?.peran === 'penjual'
  }

  const fotoUrl = produk.foto
    ? supabase.storage.from('produk').getPublicUrl(produk.foto).data.publicUrl
    : null

  const promptDaftar =
    '/daftar?pesan=' +
    encodeURIComponent(`Daftar atau masuk untuk memesan atau bertanya tentang "${produk.nama}".`)

  return (
    <>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Koleksi</Link>
        <span aria-hidden="true">/</span>
        <span>{produk.nama}</span>
      </nav>

      <section className="product-detail">
        <div className="detail-media">
          {fotoUrl ? (
            <img className="foto" src={fotoUrl} alt={produk.nama} />
          ) : (
            <div className="foto" aria-hidden="true">{produk.nama.slice(0, 1).toUpperCase()}</div>
          )}
        </div>

        <div className="detail-info">
          <div style={{ marginBottom: '10px' }}>
            <span className={`badge ${produk.stok > 0 ? 'dibayar' : 'batal'}`}>
              {produk.stok > 0 ? `Tersedia (${produk.stok})` : 'Stok Habis'}
            </span>
          </div>

          <h1>{produk.nama}</h1>
          <p className="detail-price">Rp{produk.harga.toLocaleString('id-ID')}</p>

          <p style={{ color: 'var(--s)' }}>
            Dirancang dengan potongan modern minimalis yang nyaman untuk pemakaian harian maupun
            acara semi-formal. Hubungi penjual lewat fitur Chat untuk memastikan ketersediaan
            detail ukuran atau varian.
          </p>

          {!penjual ? (
            <div className="detail-actions">
              {produk.stok > 0 &&
                (uid ? (
                  <form action={beli}>
                    <input type="hidden" name="id" value={produk.id} />
                    <button type="submit" style={{ width: '100%' }}>Beli Sekarang</button>
                  </form>
                ) : (
                  <Link href={promptDaftar} className="btn">Beli Sekarang</Link>
                ))}

              {uid ? (
                <form action={mulaiChat}>
                  <input type="hidden" name="id" value={produk.id} />
                  <button type="submit" className="secondary" style={{ width: '100%' }}>
                    Chat Penjual
                  </button>
                </form>
              ) : (
                <Link href={promptDaftar} className="btn secondary">Chat Penjual</Link>
              )}
            </div>
          ) : (
            <div className="detail-actions">
              <Link href="/dashboard" className="btn secondary">Kelola di Dashboard</Link>
            </div>
          )}

          <div className="size-guide">
            <h3>Panduan Ukuran Standar ZAR’S (cm)</h3>
            <table>
              <thead>
                <tr>
                  <th>Ukuran</th>
                  <th>Lingkar Dada</th>
                  <th>Panjang Baju</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>S</td><td>94</td><td>66</td></tr>
                <tr><td>M</td><td>100</td><td>68</td></tr>
                <tr><td>L</td><td>106</td><td>70</td></tr>
                <tr><td>XL</td><td>112</td><td>72</td></tr>
              </tbody>
            </table>
            <small>Toleransi ukuran 1–2 cm. Gunakan Chat untuk konfirmasi ukuran aktual produk ini.</small>
          </div>
        </div>
      </section>
    </>
  )
}
