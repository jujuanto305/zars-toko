# ZAR’S: tahap 1 (akun dan database)
1. Pasang Node.js versi LTS terbaru.
2. Buat project di supabase.com.
3. Di SQL Editor, jalankan seluruh isi supabase/schema.sql (sekali saja).
4. Salin .env.example menjadi .env.local, isi Project URL dan Publishable key.
5. Authentication > URL Configuration: Site URL http://localhost:3000,
   tambahkan Redirect URL http://localhost:3000/auth/callback
6. Di folder ini: npm install, lalu npm run dev. Buka http://localhost:3000/daftar

Email bawaan Supabase sangat terbatas (hanya ke anggota tim project).
Untuk uji coba, matikan "Confirm email" di pengaturan provider Email.
Sebelum online, nyalakan lagi dan pasang SMTP sendiri (misalnya Resend).
