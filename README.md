# Sera Kampus

Sera adalah proyek kampus untuk mempelajari produk asuransi dari brosur. Aplikasi menyediakan tanya jawab dengan rujukan sumber, perbandingan produk, dan simulasi percakapan dengan calon nasabah.

## Dataset

Folder [dataset/](dataset/) berisi 12 PDF produk dari AIA, BCA Life, Manulife, MSIG Life, dan Prudential. Ini mencakup dua dokumen MiTreasure Whole Life Legacy dari Manulife. Folder [backend/seed/](backend/seed/) memuat teks yang dibaca chatbot dan ringkasan yang dipakai fitur perbandingan.

Saat backend mulai, `SEED_DIR` menentukan folder yang dimuat ke Firestore. Gunakan proyek Firebase baru khusus Sera Kampus agar basis pengetahuan dimulai dari dataset repo ini. Untuk memperbarui dokumen yang sudah terdaftar, kelola sumbernya di `/admin` melalui akun admin.

Lihat [dokumentasi sumber dataset, metodologi, dan audit bias](docs/dataset-dan-metodologi.md) untuk tautan resmi setiap PDF dan rancangan evaluasi proyek kuliah.

## Menjalankan secara lokal

Siapkan Python 3.11+, Node.js 20.9+, akun OpenRouter, dan proyek Firebase dengan Google Sign-in serta Firestore. Daftarkan `localhost` sebagai domain resmi Firebase Authentication untuk pengembangan lokal.

- **Backend** — salin `backend/.env.example` ke `backend/.env`. Isi `OPENROUTER_API_KEY`, `FIREBASE_SERVICE_ACCOUNT` atau `FIREBASE_SERVICE_ACCOUNT_FILE`, dan `ADMIN_EMAILS`.
- **Frontend** — salin `frontend/.env.example` ke `frontend/.env.local`. Isi `NEXT_PUBLIC_FIREBASE_*` menggunakan konfigurasi aplikasi web Firebase dari proyek yang sama.

Jalankan `.\run-local.ps1` di Windows, atau buka dua terminal:

```bash
cd backend
python -m pip install -r requirements.txt
python -m uvicorn app.main:app --reload
```

```bash
cd frontend
npm ci
npm run dev
```

UI tersedia di [localhost:3000](http://localhost:3000) dan dokumentasi API di [localhost:8000/docs](http://localhost:8000/docs).

Untuk Docker, salin `.env.example` di root ke `.env`, isi konfigurasi backend dan frontend di file tersebut, lalu jalankan `docker compose up --build`.

## Teknologi

Next.js dan Tailwind CSS untuk antarmuka, FastAPI untuk backend, Firebase Authentication dan Firestore untuk akun serta data, dan OpenRouter untuk akses model bahasa.

Lihat [panduan deployment](DEPLOY.md) untuk konfigurasi hosting dan [contoh latihan roleplay](docs/sales-scripts.md) untuk simulasi percakapan.
