# Deployment Sera Kampus

## Firebase

Buat proyek Firebase khusus versi kampus. Aktifkan Google Sign-in dan buat database Firestore. Backend memakai Firebase Admin SDK untuk membaca dan menulis data. Gunakan proyek yang sama untuk service account backend dan konfigurasi aplikasi web frontend.

## Backend

Deploy folder `backend/` dari repo ini sebagai layanan Docker. Blueprint `render.yaml` memakai direktori tersebut sebagai konteks build. Untuk Hugging Face Spaces, buat Space khusus versi kampus, atur remote `hf-space`, lalu jalankan `.\scripts\deploy-backend.ps1`.

Isi `OPENROUTER_API_KEY`, `FIREBASE_SERVICE_ACCOUNT`, `ADMIN_EMAILS`, dan `CORS_ORIGINS` melalui konfigurasi layanan. Cek `/health` setelah deploy. Image backend menyertakan `backend/seed/` dan memuatnya ke Firestore melalui `SEED_DIR=/app/seed`.

## Frontend

Deploy `frontend/` sebagai aplikasi Next.js. Isi `BACKEND_URL` dan `NEXT_PUBLIC_FIREBASE_*` sesuai `frontend/.env.example`, lalu tambahkan domain frontend ke daftar domain yang diizinkan di Firebase Authentication. Masuk dengan akun admin, cek daftar sumber di `/admin`, dan coba pertanyaan tentang salah satu brosur.
