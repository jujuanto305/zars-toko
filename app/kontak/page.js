import Link from 'next/link'
import ContactForm from '../../components/ContactForm'

export const metadata = {
  title: 'Kontak — ZAR’S Fashion',
  description: 'Hubungi tim ZAR’S Fashion untuk pertanyaan produk, ukuran, pesanan, dan kerja sama.',
}

export default function Kontak() {
  return (
    <>
      <section className="story-banner">
        <span className="eyebrow">Kontak ZAR’S</span>
        <h1>Ada Pertanyaan? Kami Siap Membantu.</h1>
        <p>
          Hubungi kami untuk konsultasi ukuran, informasi bahan, status pesanan, maupun kebutuhan pemesanan khusus.
        </p>
      </section>

      <section className="split">
        <div className="info-list">
          <div className="info-item">
            <strong>Studio &amp; Layanan Pelanggan</strong>
            <p>ZAR’S Fashion Studio — Senin hingga Sabtu, pukul 09.00 – 17.00 WIB.</p>
          </div>

          <div className="info-item">
            <strong>Email Resmi</strong>
            <p>halo@zarsfashion.id</p>
          </div>

          <div className="info-item">
            <strong>Chat Langsung dengan Penjual</strong>
            <p>
              Sudah punya akun pembeli? Anda dapat bertanya langsung dari tombol <em>Chat</em> pada setiap produk di halaman koleksi.
            </p>
            <div style={{ marginTop: '12px' }}>
              <Link href="/#koleksi" className="btn secondary">Kembali ke Koleksi</Link>
            </div>
          </div>
        </div>

        <ContactForm />
      </section>
    </>
  )
}
