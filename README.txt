CANCER 🦀 — DEPLOY KE NETLIFY

ISI FOLDER
- index.html: tampilan Cancer (awan dan desain dipertahankan)
- netlify/functions/chat.js: backend yang memanggil Gemini
- netlify.toml: konfigurasi Netlify

LANGKAH
1. Ekstrak ZIP ini.
2. Upload folder/proyek ini ke GitHub, lalu hubungkan repository ke Netlify
   (atau gunakan metode deploy manual Netlify yang mendukung Functions).
3. Di Netlify buka: Site configuration / Project configuration
   -> Environment variables.
4. Tambahkan environment variable:
   Key: GEMINI_API_KEY
   Value: API key Google AI Studio milikmu.
5. Simpan, lalu lakukan deploy ulang.
6. Buka URL website Netlify. Coba kirim pesan ke Cancer.

PENTING
- Jangan masukkan API key ke index.html.
- Jangan kirim API key ke dosen atau unggah ke GitHub.
- API key disimpan sebagai environment variable server Netlify.
- Penggunaan Gemini dapat memiliki kuota/batas dan biaya sesuai ketentuan akun Google.
- Batasi akses/penggunaan website bila URL dibagikan ke publik; backend ini belum memiliki login atau pembatasan pengguna.
