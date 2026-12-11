import Link from 'next/link'
import { daftar } from '../actions'

export default async function Daftar({ searchParams }) {
  const { pesan } = await searchParams
  return (
    <div className="auth">
      <h1>Buat akun ZAR’S</h1>
      <p style={{ color: 'var(--s)', marginBottom: '16px' }}>Daftar gratis untuk memesan produk dan chat langsung dengan penjual.</p>
      {pesan && <p role="alert">{pesan}</p>}
      <form action={daftar}>
        <div className="field">
          <label htmlFor="daftar-nama">Nama lengkap</label>
          <input id="daftar-nama" name="nama" placeholder="Nama Anda" required autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="daftar-email">Email</label>
          <input id="daftar-email" name="email" type="email" placeholder="nama@email.com" required autoComplete="email" />
        </div>
        <div className="field">
          <label htmlFor="daftar-password">Kata sandi</label>
          <input id="daftar-password" name="password" type="password" placeholder="Minimal 8 karakter" minLength={8} required autoComplete="new-password" />
        </div>
        <div className="field">
          <label htmlFor="daftar-peran">Peran akun</label>
          <select id="daftar-peran" name="peran" defaultValue="pembeli">
            <option value="pembeli">Saya pembeli</option>
            <option value="penjual">Saya penjual</option>
          </select>
        </div>
        <button type="submit">Daftar</button>
      </form>
      <p style={{ marginTop: '14px', marginBottom: 0 }}>
        Sudah punya akun? <Link href="/masuk">Masuk di sini</Link>
      </p>
    </div>
  )
}
