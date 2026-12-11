import './globals.css'
import { createClient } from '../lib/supabase'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export const metadata = {
  title: 'ZAR’S — Toko Fashion Modern Minimalis',
  description: 'Koleksi fashion modern minimalis dan natural dari ZAR’S.',
}

export default async function Layout({ children }) {
  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()
  const loggedIn = Boolean(data?.claims)

  return (
    <html lang="id">
      <body>
        <a href="#main-content" className="skip-link">Langsung ke konten</a>
        <div className="announce">
          ZAR’S Fashion &bull; Modern Minimalis &amp; Natural &bull; Lihat katalog bebas tanpa login
        </div>
        <Navbar loggedIn={loggedIn} />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
