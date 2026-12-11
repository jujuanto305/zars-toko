'use client'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { keluar } from '../app/actions'

export default function Navbar({ loggedIn }) {
  const [buka, setBuka] = useState(false)
  const path = usePathname()
  const aktif = href => (href === '/' ? path === '/' : path.startsWith(href)) ? 'aktif' : undefined
  const tutup = () => setBuka(false)

  return (
    <header className="top">
      <div className="top-inner">
        <Link href="/" className="brand" onClick={tutup}>
          <img src="/logo.png" alt="ZAR’S" />
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={buka}
          aria-controls="nav-utama"
          onClick={() => setBuka(v => !v)}
        >
          {buka ? 'Tutup' : 'Menu'}
        </button>

        <nav id="nav-utama" className={buka ? 'buka' : undefined} aria-label="Navigasi utama">
          <Link href="/" className={aktif('/')} onClick={tutup}>Koleksi</Link>
          <Link href="/tentang" className={aktif('/tentang')} onClick={tutup}>Tentang Kami</Link>
          <Link href="/services" className={aktif('/services')} onClick={tutup}>Layanan</Link>
          <Link href="/kontak" className={aktif('/kontak')} onClick={tutup}>Kontak</Link>

          {loggedIn ? <>
            <Link href="/dashboard" className={aktif('/dashboard')} onClick={tutup}>Dashboard</Link>
            <Link href="/chat" className={aktif('/chat')} onClick={tutup}>Chat</Link>
            <Link href="/pesanan" className={aktif('/pesanan')} onClick={tutup}>Pesanan</Link>
            <form action={keluar}>
              <button className="plain" type="submit">Keluar</button>
            </form>
          </> : <>
            <Link href="/masuk" className={aktif('/masuk')} onClick={tutup}>Masuk</Link>
            <Link href="/daftar" className="nav-cta" onClick={tutup}>Daftar</Link>
          </>}
        </nav>
      </div>
    </header>
  )
}
