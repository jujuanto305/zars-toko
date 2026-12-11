import Link from 'next/link'
import { daftar } from '../actions'

export default async function Daftar({ searchParams }) {
  const { pesan } = await searchParams
  return <div className="auth">
    <h1>Buat akun ZAR’S</h1>
    {pesan && <p role="alert">{pesan}</p>}
    <form action={daftar}>
      <input name="nama" placeholder="Nama" required />
      <input name="email" type="email" placeholder="Email" required />
      <input name="password" type="password" placeholder="Kata sandi (minimal 8)" minLength={8} required />
      <select name="peran"><option value="pembeli">Saya pembeli</option><option value="penjual">Saya penjual</option></select>
      <button>Daftar</button>
    </form>
    <Link href="/masuk">Sudah punya akun? Masuk</Link>
  </div>
}
