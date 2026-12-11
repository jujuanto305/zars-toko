import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <h3>ZAR’S Fashion</h3>
          <p style={{ color: 'var(--s)', fontSize: '0.92rem', maxWidth: '38ch' }}>
            Busana modern minimalis dengan sentuhan natural dan warna maroon khas ZAR’S, dirancang nyaman untuk aktivitas harian hingga acara spesial.
          </p>
        </div>

        <div className="footer-links">
          <h3>Jelajahi</h3>
          <Link href="/">Koleksi Produk</Link>
          <Link href="/tentang">Tentang Kami</Link>
          <Link href="/services">Layanan</Link>
          <Link href="/kontak">Kontak &amp; Konsultasi</Link>
        </div>

        <div className="footer-links">
          <h3>Layanan &amp; Akun</h3>
          <Link href="/masuk">Masuk</Link>
          <Link href="/daftar">Daftar Pembeli / Penjual</Link>
          <Link href="/pesanan">Cek Pesanan</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <span>&copy; {new Date().getFullYear()} ZAR’S Fashion.</span>
        <span>Senin – Sabtu, 09.00 – 17.00 WIB</span>
      </div>
    </footer>
  )
}
