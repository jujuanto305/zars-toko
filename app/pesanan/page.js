import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '../../lib/supabase'
import { konfirmasi, kirimUlang, batalkan } from './actions'
import CopyButton from '../../components/CopyButton'
import ConfirmButton from '../../components/ConfirmButton'

const TABS = [
  { key: 'semua', label: 'Semua' },
  { key: 'menunggu', label: 'Menunggu' },
  { key: 'dibayar', label: 'Dibayar' },
  { key: 'batal', label: 'Batal' },
]

const STATUS_LABEL = {
  menunggu: 'Menunggu Pembayaran',
  dibayar: 'Sudah Dibayar',
  batal: 'Dibatalkan',
}

export default async function Pesanan({ searchParams }) {
  const { pesan, status } = await searchParams
  const aktifTab = TABS.some(t => t.key === status) ? status : 'semua'

  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()
  const uid = data?.claims?.sub
  if (!uid) redirect('/masuk')

  const { data: allOrders } = await supabase.from('orders').select().order('created_at', { ascending: false })
  const orders = aktifTab === 'semua' ? allOrders : allOrders?.filter(o => o.status === aktifTab)
  const infoTransfer = process.env.INFO_TRANSFER || 'Hubungi penjual melalui Chat untuk detail rekening.'

  return (
    <>
      <div className="section-head">
        <div>
          <h1>Pesanan</h1>
          <p>Pantau status pembelian, instruksi transfer, dan konfirmasi pembayaran.</p>
        </div>
        <Link href="/" className="btn secondary">Jelajahi Koleksi</Link>
      </div>

      {pesan && <p role="alert">{pesan}</p>}

      <nav className="order-tabs" aria-label="Filter status pesanan">
        {TABS.map(t => {
          const jumlah = t.key === 'semua'
            ? allOrders?.length ?? 0
            : allOrders?.filter(o => o.status === t.key).length ?? 0
          return (
            <Link
              key={t.key}
              href={t.key === 'semua' ? '/pesanan' : `/pesanan?status=${t.key}`}
              className={`order-tab ${aktifTab === t.key ? 'aktif' : ''}`}
            >
              {t.label} ({jumlah})
            </Link>
          )
        })}
      </nav>

      {!orders?.length && (
        <div className="panel">
          <p style={{ margin: 0 }}>
            {aktifTab === 'semua'
              ? 'Belum ada pesanan. Mulailah dengan memilih produk di halaman Koleksi.'
              : `Tidak ada pesanan dengan status "${aktifTab}".`}
          </p>
        </div>
      )}

      <ul className="order-list">
        {orders?.map(o => {
          const tanggal = new Date(o.created_at).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          })

          return (
            <li key={o.id} className="order-card">
              <div className="order-head">
                <div>
                  <strong style={{ color: 'var(--m)' }}>ZR-{o.id}</strong>{' '}
                  <small>&bull; {tanggal}</small>
                </div>
                <span className={`badge ${o.status}`}>{STATUS_LABEL[o.status] ?? o.status}</span>
              </div>

              <div className="order-meta">
                <div>
                  {o.product_id ? (
                    <Link href={`/produk/${o.product_id}`} style={{ fontWeight: 600, textDecoration: 'none' }}>
                      {o.nama_produk}
                    </Link>
                  ) : (
                    <strong>{o.nama_produk}</strong>
                  )}
                  {o.seller_id === uid && (
                    <div>
                      <small>Pembeli: {o.nama_pembeli}</small>
                    </div>
                  )}
                </div>
                <span className="harga">Rp{o.harga.toLocaleString('id-ID')}</span>
              </div>

              {o.buyer_id === uid && o.status === 'menunggu' && (
                <div className="transfer-box">
                  <div>
                    <small>Transfer ke rekening berikut:</small>
                    <p>{infoTransfer}</p>
                  </div>
                  <CopyButton text={process.env.INFO_TRANSFER} />
                </div>
              )}

              {o.seller_id === uid && o.status === 'menunggu' && (
                <div className="order-actions">
                  <form action={konfirmasi}>
                    <input type="hidden" name="id" value={o.id} />
                    <button type="submit">Konfirmasi Uang Masuk</button>
                  </form>
                  <form action={batalkan}>
                    <input type="hidden" name="id" value={o.id} />
                    <ConfirmButton
                      className="danger-outline"
                      message={`Batalkan pesanan ZR-${o.id} (${o.nama_produk})? Stok produk akan dikembalikan.`}
                    >
                      Batalkan Pesanan
                    </ConfirmButton>
                  </form>
                </div>
              )}

              {o.seller_id === uid && o.status === 'dibayar' && (
                <div className="order-actions">
                  <form action={kirimUlang}>
                    <input type="hidden" name="id" value={o.id} />
                    <button type="submit" className="secondary">Kirim Ulang Bukti</button>
                  </form>
                </div>
              )}
            </li>
          )
        })}
      </ul>
    </>
  )
}
