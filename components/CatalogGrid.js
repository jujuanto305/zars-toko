'use client'
import { useMemo, useState } from 'react'
import Link from 'next/link'

export default function CatalogGrid({ items, uid, penjual, promptDaftar, beliAction, chatAction }) {
  const [cari, setCari] = useState('')
  const [status, setStatus] = useState('semua')
  const [urut, setUrut] = useState('terbaru')

  const hasil = useMemo(() => {
    const q = cari.trim().toLowerCase()
    let list = items.filter(p => {
      if (q && !p.nama.toLowerCase().includes(q)) return false
      if (status === 'tersedia' && p.stok <= 0) return false
      if (status === 'habis' && p.stok > 0) return false
      return true
    })

    if (urut === 'termurah') list = [...list].sort((a, b) => a.harga - b.harga)
    else if (urut === 'termahal') list = [...list].sort((a, b) => b.harga - a.harga)
    return list
  }, [items, cari, status, urut])

  if (!items.length) {
    return (
      <div className="panel">
        <p style={{ margin: 0 }}>
          Koleksi produk sedang diperbarui. Silakan hubungi kami lewat halaman <Link href="/kontak">Kontak</Link>.
        </p>
      </div>
    )
  }

  return (
    <>
      <div className="catalog-controls" role="region" aria-label="Filter dan pencarian koleksi">
        <div className="catalog-search">
          <label htmlFor="cari-produk" className="sr-only">Cari produk</label>
          <input
            id="cari-produk"
            type="search"
            value={cari}
            onChange={e => setCari(e.target.value)}
            placeholder="Cari nama produk (mis. tunik, kemeja, gamis)..."
          />
        </div>

        <div className="catalog-filters">
          <div className="order-tabs" style={{ margin: 0 }} role="group" aria-label="Filter ketersediaan">
            {[
              ['semua', 'Semua'],
              ['tersedia', 'Tersedia'],
              ['habis', 'Habis'],
            ].map(([key, label]) => (
              <button
                key={key}
                type="button"
                className={`order-tab ${status === key ? 'aktif' : ''}`}
                onClick={() => setStatus(key)}
              >
                {label}
              </button>
            ))}
          </div>

          <select aria-label="Urutkan produk" value={urut} onChange={e => setUrut(e.target.value)}>
            <option value="terbaru">Terbaru</option>
            <option value="termurah">Harga Terendah</option>
            <option value="termahal">Harga Tertinggi</option>
          </select>
        </div>
      </div>

      {!hasil.length ? (
        <div className="panel" style={{ textAlign: 'center', padding: '32px 20px' }}>
          <p style={{ marginBottom: '12px' }}>Tidak ada produk yang cocok dengan filter Anda.</p>
          <button
            type="button"
            className="secondary"
            onClick={() => {
              setCari('')
              setStatus('semua')
              setUrut('terbaru')
            }}
          >
            Reset Pencarian
          </button>
        </div>
      ) : (
        <ul className="grid">
          {hasil.map(p => (
            <li key={p.id} className="kartu">
              <Link href={`/produk/${p.id}`} className="kartu-link" aria-label={`Lihat detail ${p.nama}`}>
                <div className="foto-box">
                  {p.fotoUrl ? (
                    <img className="foto" src={p.fotoUrl} alt={p.nama} loading="lazy" />
                  ) : (
                    <div className="foto" aria-hidden="true">{p.nama.slice(0, 1).toUpperCase()}</div>
                  )}
                  <span className={`stok-pill ${p.stok > 0 ? 'ready' : 'sold'}`}>
                    {p.stok > 0 ? `Stok ${p.stok}` : 'Habis'}
                  </span>
                </div>
              </Link>

              <div className="isi">
                <h3>
                  <Link href={`/produk/${p.id}`} className="kartu-judul">{p.nama}</Link>
                </h3>
                <span className="harga">Rp{p.harga.toLocaleString('id-ID')}</span>
                <small>{p.stok > 0 ? `Siap kirim (${p.stok} pcs)` : 'Stok habis'}</small>

                {!penjual && (
                  <div className="aksi">
                    {p.stok > 0 &&
                      (uid ? (
                        <form action={beliAction}>
                          <input type="hidden" name="id" value={p.id} />
                          <button type="submit">Beli</button>
                        </form>
                      ) : (
                        <Link href={promptDaftar} className="btn">Beli</Link>
                      ))}

                    {uid ? (
                      <form action={chatAction}>
                        <input type="hidden" name="id" value={p.id} />
                        <button type="submit" className="secondary">Chat</button>
                      </form>
                    ) : (
                      <Link href={promptDaftar} className="btn secondary">Chat</Link>
                    )}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
