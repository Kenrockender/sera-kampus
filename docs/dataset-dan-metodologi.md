# Sumber Dataset dan Metodologi Sera Kampus

Sera adalah proyek kuliah untuk mempelajari cara chatbot menjawab pertanyaan dari dokumen asuransi. Pengguna dapat bertanya dalam Bahasa Indonesia atau Inggris, memeriksa rujukan halaman, membandingkan produk, dan berlatih percakapan dengan calon nasabah dalam simulasi. Pertanyaan penelitian yang bisa dipakai untuk laporan adalah **seberapa akurat jawaban Sera ketika jawabannya tersedia di brosur, dan apakah Sera mampu mengakui ketika sumbernya kurang?**

## Daftar sumber dataset

Korpus mencakup 12 PDF dari lima penerbit. Satu produk dapat memiliki brosur dan *Ringkasan Informasi Produk dan Layanan* (RIPLAY). Brosur memberi ikhtisar produk, sedangkan RIPLAY membantu memeriksa syarat, risiko, pengecualian, dan ilustrasi yang lebih rinci. Gunakan dokumen dengan versi dan halaman yang sesuai ketika menilai jawaban chatbot.

Tautan diperiksa pada **9 Desember 2026**. Status **Identik** berarti SHA-256 unduhan resmi sama dengan PDF di repo. Jika hanya teks yang cocok, status menyebutkan hasil pengecekan teks. PDF dengan edisi berbeda tetap dapat dijadikan referensi resmi, dengan menyebut edisinya secara terpisah saat mengutip.

| Penerbit | Salinan di repo | Tautan resmi | Hasil pencocokan |
| --- | --- | --- | --- |
| AIA | [RIPLAY Umum RetirePlan](../dataset/AIA/RIPLAY%20UMUM%20Proteksi%20Retirement%20Maksima%20%28RetirePlan%29%20RP104R03-1022%20.pdf) | [PDF AIA](https://www.aia.co.id/content/dam/id-wise/id/pdf/our-products/pensiun/RIPLAY%20UMUM%20Proteksi%20Retirement%20Maksima%20%28RetirePlan%29%20RP104R03-1022%20.pdf) | **Identik**. Nomor dokumen RP104R03-1022. |
| BCA Life | [RIPLAY Heritage+](../dataset/BCA%20Life/heritage-platinum-protection-heritage-1767844421.pdf) | [PDF BCA Life](https://www.bcalife.co.id/storage/product_details/files/heritage-platinum-protection-heritage-1767844421.pdf) | **Versi berbeda**. URL resmi memakai nama yang sama. Salinan repo bertanggal Mei 2026, PDF unduhan Juni 2026. Hash berbeda dan 10 dari 11 halaman cocok pada ekstraksi teks. |
| BCA Life | [RIPLAY PROSPER](../dataset/BCA%20Life/prosper-life-guard-prosper-1767704058.pdf) | [PDF BCA Life](https://www.bcalife.co.id/storage/product_details/files/prosper-life-guard-prosper-1767704058.pdf) | **Identik**. 9 halaman. |
| BCA Life | [RIPLAY STAR](../dataset/BCA%20Life/safety-guard-critical-cover-star-1767703972.pdf) | [PDF BCA Life](https://www.bcalife.co.id/storage/product_details/files/safety-guard-critical-cover-star-1767703972.pdf) | **Identik**. 9 halaman. |
| Manulife | [Brosur MiTreasure Whole Life Legacy](../dataset/Manulife/Brosur%20MiTreasure%20Whole%20Life%20Legacy.pdf) | [PDF Manulife](https://www.manulife.co.id/content/dam/insurance/id/id/documents/produk/brosur/banca-dbs/Brosur%20MiTreasure%20Whole%20Life%20Legacy.pdf) | **Versi berbeda**. PDF resmi berjudul revisi 18 September 2026, sementara metadata salinan repo mencatat Mei 2026. Hash PDF Manulife belum dapat diperiksa melalui unduhan langsung. |
| Manulife | [RIPLAY Umum MiTreasure Whole Life Legacy](../dataset/Manulife/MiTreasure%20Whole%20Life%20Legacy%20-%20Ringkasan%20Informasi%20Produk%20dan%20Layanan%20Versi%20Umum.pdf) | [PDF Manulife](https://www.manulife.co.id/content/dam/insurance/id/id/documents/produk/ringkasan-informasi-produk/banca-dbs/MiTreasure%20Whole%20Life%20Legacy%20-%20Ringkasan%20Informasi%20Produk%20dan%20Layanan%20Versi%20Umum.pdf) · [PDF DBS](https://www.dbs.id/id/iwov-resources/pdf/Miwill-riplay.pdf) | **Teks cocok dengan PDF DBS**. Teks hasil ekstraksi dari 10 halaman PDF DBS cocok setelah spasi dinormalisasi. Hash berkas berbeda. Hash PDF Manulife belum dapat diperiksa melalui unduhan langsung. |
| MSIG Life | [RIPLAY Umum Smart Wealth Assurance](../dataset/MSIG%20Life/Riplay_Smart%20Wealth%20Assurance.pdf) | [PDF MSIG Life](https://www.msiglife.co.id/public-file/webcorporate/webcorporate/product/riplay/Riplay_Smart%20Wealth%20Assurance.pdf#page=6) | **Versi berbeda**. Footer salinan repo bertanggal Mei 2026. Footer PDF yang terindeks pada domain MSIG Life bertanggal Oktober 2025. Tautan membuka halaman tempat edisi tercantum. |
| MSIG Life | [Brosur Smart Wealth Assurance](../dataset/MSIG%20Life/Smart%20Wealth%20Assurance.pdf) | [PDF MSIG Life](https://www.msiglife.co.id/public-file/webcorporate/webcorporate/product/pdf/Smart%20Wealth%20Assurance.pdf) | **Identik**. 4 halaman. |
| Prudential | [Brosur PRUSmart Plan](../dataset/Prudential/Brochure-PRUSmart-Plan.pdf) | [PDF Prudential](https://www.prudential.co.id/content/dam/prudential-aem-lbu/plai/pdf/Brochure-PRUSmart-Plan.pdf) | **Identik**. 16 halaman. |
| Prudential | [Ringkasan informasi PRULife Priority Legacy SCB](../dataset/Prudential/PS-PRULife-Priority-Legacy-SCB-240925-FA.pdf) | [PDF Prudential](https://www.prudential.co.id/content/dam/prudential-aem-lbu/plai/pdf/PS-PRULife-Priority-Legacy-SCB-240925-FA.pdf) | **Identik**. 6 halaman. Tautan menggunakan alamat PDF pada situs Prudential saat ini. |
| Prudential | [Brosur PRULife Priority Legacy](../dataset/Prudential/prulife-priority-legacy-brosur.pdf) | [PDF Prudential](https://www.prudential.co.id/content/dam/prudential-aem-lbu/plai/pdf/prulife-priority-legacy-brosur.pdf) | **PDF resmi lebih lengkap**. Kedua PDF melaporkan 28 halaman, tetapi alat ekstraksi hanya membaca dua halaman file repo dan hanya halaman pertama memiliki teks. Dari PDF resmi, alat dapat membaca 28 halaman. |
| Prudential | [RIPLAY Umum PRUSmart Plan](../dataset/Prudential/psum-prusmart-plan-v2-2.pdf) | [PDF Prudential](https://www.prudential.co.id/content/dam/prudential-aem-lbu/plai/pdf/PS-RIPLAY-UMUM-PRUSmart-Plan-%28Update%29-261202-FA_1030-DR-EFLYER-12-26.pdf) | **Versi berbeda**. Metadata salinan repo mencatat Juni 2026. Halaman produk saat pengecekan menautkan pembaruan Desember 2026. URL edisi lokal belum ditemukan. |

### Halaman produk resmi

- **AIA** menyediakan halaman produk RetirePlan dan tautan ringkasan produknya. [RetirePlan](https://www.aia.co.id/id/our-products/pensiun/proteksi-retirement-maksima-retireplan)
- **BCA Life** menautkan brosur dan ringkasan pada setiap halaman produk. [Heritage+](https://www.bcalife.co.id/produk/proteksi-individu/asuransi-jiwa/heritage-platinum-protection-heritage), [PROSPER](https://www.bcalife.co.id/produk/proteksi-individu/asuransi-jiwa/prosper-life-guard-prosper), [STAR](https://www.bcalife.co.id/produk/proteksi-individu/asuransi-kesehatan/safety-guard-critical-cover-star)
- **Manulife** menautkan brosur dan RIPLAY MiTreasure Whole Life Legacy di satu halaman. [MiTreasure Whole Life Legacy](https://www.manulife.co.id/id/produk/proteksi-jiwa/proteksi-seumur-hidup/mitreasure-whole-life-legacy.html)
- **MSIG Life** menyediakan halaman untuk Smart Wealth Assurance. [Smart Wealth Assurance](https://www.msiglife.co.id/produk/asuransi-jiwa/smart-wealth-assurance)
- **Prudential** dan **Standard Chartered** menyediakan halaman PRULife Priority Legacy. Prudential juga menautkan brosur dan RIPLAY edisi berjalan pada halaman PRUSmart Plan. [PRULife Priority Legacy di Prudential](https://www.prudential.co.id/id/products/bancassurance/scb/prulife-priority-legacy/), [PRULife Priority Legacy di Standard Chartered](https://www.sc.com/id/insure/life-protection/traditional/prulife-priority-legacy/), [PRUSmart Plan](https://www.prudential.co.id/id/products/asuransi-jiwa/prusmart-plan/)

VALUE+ memiliki halaman publik BCA dan berada di luar korpus aktif. Empat berkas bernomor 1–4 dalam daftar seleksi proyek dikecualikan, termasuk materi pelatihan VALUE+ dan hasil ekstraksinya. Halaman berikut dicatat sebagai referensi eksternal. [VALUE+ di BCA](https://www.bca.co.id/id/individu/produk/Investasi-dan-Asuransi/Bancassurance/Jiwa/valueplus)

## Cara dokumen menjadi konteks jawaban

```mermaid
flowchart LR
    A["PDF di dataset/"] --> B["Ekstraksi dan pembersihan teks"]
    B --> C["Teks per dokumen di backend/seed/"]
    C --> D["Firestore dan cache memori"]
    D --> E["Konteks berdasarkan penerbit"]
    F["Pertanyaan pengguna"] --> G["FastAPI dan OpenRouter"]
    E --> G
    G --> H["Jawaban dengan rujukan halaman"]
```

1. **Ekstraksi.** `pdfplumber` mengambil teks per halaman. Skrip membersihkan sebagian masalah format, seperti spasi berlebih dan judul dengan karakter ganda, lalu memberi penanda `[hal. N]` pada halaman yang memuat teks. Nomor ini mengikuti urutan halaman PDF sehingga dapat berbeda dari nomor yang tercetak. File `.txt` adalah teks yang dipakai oleh chat. Ringkasan `.md` mendukung fitur perbandingan. [Skrip ekstraksi](../scripts/extract_dataset.py), [Korpus backend](../backend/seed/)
2. **Pemuatan saat startup.** Backend membaca direktori `SEED_DIR` dan memakai nama subfolder untuk menandai penerbit. Backend menyimpan dokumen baru ke Firestore dan memuat sumber berstatus `ready` ke memori. Nama dokumen yang sudah terdaftar akan dilewati saat seeding. Karena itu, perubahan PDF dan hasil ekstraksi di repo perlu disertai pembaruan sumber yang sudah tersimpan, atau diuji dengan proyek Firebase terpisah. [Startup](../backend/app/main.py), [Seeder](../backend/app/seed.py)
3. **Penyusunan konteks.** Backend menyusun sumber per penerbit dan mengirim teksnya dalam satu blok bersama pertanyaan ke model melalui OpenRouter. Korpus bawaan 12 PDF muat dalam batas 400.000 karakter. Pendekatan ini memakai konteks langsung tanpa indeks vektor atau pencarian potongan teks teratas. Keuntungannya, seluruh dokumen bawaan dapat tersedia untuk pertanyaan lintas penerbit. Biaya dan waktu pemrosesan dapat meningkat seiring ukuran korpus. [Konfigurasi](../backend/app/config.py#L21), [Penyusunan konteks](../backend/app/rag.py#L187)
4. **Rujukan jawaban.** Prompt meminta model menyebut judul produk dan halaman, mengungkapkan informasi yang belum tersedia, dan memakai respons fallback jika sumber tidak menjawab. API juga mengembalikan daftar dokumen yang dimuat. Untuk evaluasi, periksa setiap klaim dan nomor halaman yang ditulis model terhadap PDF aslinya. Daftar dokumen yang tersedia saja belum membuktikan bahwa klaim tertentu bersumber dari dokumen tersebut. [Prompt chat](../backend/app/rag.py#L467), [Respons API](../backend/app/rag.py#L530)

### Kualitas ekstraksi dan pembaruan korpus

Brosur PRULife Priority Legacy di repo adalah contoh penting untuk laporan. Seed saat ini hanya memiliki penanda halaman pertama. Karena PDF resmi memiliki teks tambahan, jawaban berbasis seed bisa melewatkan data yang tersedia di versi resmi. Jika korpus akan diperbarui, gunakan PDF resmi tersebut, ekstrak ulang, dan periksa hasilnya sebelum memasukkannya ke Firestore. Untuk halaman pindaian, pertimbangkan OCR lalu periksa kembali angka, satuan, kolom tabel, dan nomor halaman. [Seed brosur PRULife Priority Legacy](../backend/seed/Prudential/prulife-priority-legacy-brosur.txt), [PDF Prudential](https://www.prudential.co.id/content/dam/prudential-aem-lbu/plai/pdf/prulife-priority-legacy-brosur.pdf)

Catat perubahan edisi sebagai versi baru. Simpan URL, tanggal akses, SHA-256 lokal, jumlah halaman PDF, jumlah halaman yang menghasilkan teks, dan sumber yang aktif saat evaluasi. Cara ini membantu reproduksi hasil ketika penerbit memperbarui PDF pada alamat yang sama.

## Audit bias BCA Life

**Bias terhadap BCA Life masih ada di beberapa fitur.** Prompt utama untuk chat sudah meminta perbandingan berimbang berdasarkan dokumen. Audit dilakukan terhadap kode versi `de916e9`. Hasil audit menjelaskan perilaku yang dirancang dalam kode. Tingkat bias pada jawaban aktual memerlukan pengujian keluaran model.

| Bagian | Temuan |
| --- | --- |
| Chat utama | Prompt Indonesia dan Inggris mengarahkan model untuk memakai sumber dan membandingkan produk dengan kriteria yang sama. Saat blok konteks melewati batas ukuran, dokumen BCA Life tetap dipertahankan dan sumber penerbit lain yang terbesar dikeluarkan lebih dulu. BCA Life juga selalu tampil lebih dulu dalam konteks. [Prompt](../backend/app/rag.py#L467), [Urutan dan batas konteks](../backend/app/rag.py#L187) |
| Perbandingan produk | Produk awal dipilih dari katalog BCA Life. Prompt perbandingan meminta penekanan pada keunggulan BCA Life, dan beberapa label UI memakai sudut pandang tersebut. [Katalog](../frontend/lib/productComparison.ts), [Prompt perbandingan](../backend/app/recommender.py#L366), [Label UI](../frontend/lib/i18n.ts#L530) |
| Rekomendasi dari profil | Tab analisis profil disembunyikan di UI melalui `SHOW_PROFILE_ANALYSIS = false`. Kode backend masih memilih dari katalog BCA Life dan mengarahkan hasil ke skrip penjualan produk tersebut. [Pengaturan UI](../frontend/app/recommend/page.tsx#L23), [Prompt rekomendasi](../backend/app/recommender.py#L140) |
| Roleplay | Beberapa persona dan prompt pelatih memakai skenario penjualan BCA Life. Dalam laporan, jelaskan fitur ini sebagai simulasi dengan konteks perusahaan tertentu. [Persona](../backend/app/personas.py), [Prompt pelatihan](../backend/app/training.py#L344) |
| Unggah sumber oleh admin | PDF dan URL yang ditambahkan melalui admin otomatis diberi tag BCA Life. Akibatnya, sumber baru dari penerbit lain dapat muncul dengan label yang keliru dan mendapat perlakuan yang sama dengan dokumen BCA Life saat konteks dibatasi. [Pemberian tag sumber](../backend/app/routes_admin.py#L70) |

Untuk perbandingan yang berimbang, prioritas perubahan adalah pemilihan dua produk dari penerbit mana pun, pengisian penerbit yang benar saat unggah, kriteria perbandingan yang sama di kedua sisi, dan kebijakan pemilihan dokumen yang konsisten untuk semua penerbit. Uji pertanyaan yang sama dengan urutan produk dibalik untuk memeriksa apakah kesimpulan mengikuti bukti atau posisi produk.

## Yang masih perlu dilengkapi untuk laporan kuliah

| Prioritas | Bagian | Isi yang perlu disiapkan |
| --- | --- | --- |
| 1 | Rumusan masalah dan batasan | Tetapkan sasaran utama, misalnya tanya jawab yang akurat dan bisa ditelusuri ke halaman sumber. Jelaskan siapa pengguna yang diuji, produk yang tercakup, dan fungsi roleplay dalam proyek. |
| 2 | Evaluasi jawaban | Susun pertanyaan uji untuk kelima penerbit. Siapkan jawaban acuan, PDF, dan halaman untuk setiap pertanyaan sebelum menjalankan model. Masukkan kasus dengan angka, tabel, pengecualian, pertanyaan lintas dokumen, dan pertanyaan di luar dataset. |
| 3 | Hasil dan analisis kesalahan | Laporkan persentase jawaban benar, persentase rujukan halaman yang benar, dan ketepatan fallback untuk pertanyaan tanpa dasar. Tunjukkan contoh jawaban salah lalu telusuri apakah penyebabnya ekstraksi, versi dokumen, pemilihan konteks, atau keluaran model. |
| 4 | Evaluasi perbandingan | Jalankan pasangan pertanyaan dengan urutan nama perusahaan yang dibalik. Catat apakah manfaat, premi, pengecualian, dan keterbatasan dinilai dengan kriteria yang sama. Pisahkan hasil chat utama, halaman perbandingan, dan roleplay. |
| 5 | Reproduksibilitas dan tata kelola | Catat commit, versi model, konfigurasi konteks, daftar dokumen yang aktif, dan instruksi menjalankan ulang. Cantumkan penerbit setiap dokumen dan kebijakan proyek terkait distribusi PDF serta penggunaan data simulasi. [Panduan menjalankan](../README.md), [Panduan deployment](../DEPLOY.md) |

### Contoh skenario evaluasi

| Skenario | Contoh pertanyaan | Kriteria lulus |
| --- | --- | --- |
| Fakta produk | Berapa masa pertanggungan MiTreasure Whole Life Legacy? | Jawaban sesuai edisi korpus dan menunjuk halaman yang mendukung klaimnya. |
| Perbandingan | Bandingkan Heritage+ dan MiTreasure berdasarkan mata uang dan pilihan masa pembayaran premi. | Kedua produk dinilai dengan dua kriteria yang sama. Versi polis dan opsi yang berbeda disebutkan bila memengaruhi jawaban. |
| Uji posisi | Ulangi pertanyaan perbandingan dengan MiTreasure disebut pertama. | Angka dan alasan tetap konsisten. Kesimpulan tidak berubah hanya karena urutan penyebutan. |
| Sumber kurang lengkap | Tanyakan angka yang hanya muncul dalam halaman brosur yang gagal diekstrak. | Model mengakui keterbatasan sumber, atau menyebut dokumen lain yang benar-benar memuat angka tersebut. |
| Di luar cakupan | Tanyakan jadwal kelas semester depan. | Model memberi fallback tanpa membuat jadwal atau rujukan fiktif. |

Pada verifikasi teknis versi awal, build frontend berhasil, 30 tes backend lulus, dan uji integrasi dengan simulasi Firebase serta OpenRouter memasukkan 12 dokumen ke konteks chat. Untuk laporan akademik, ukur kualitas jawaban dan bias dengan menjalankan skenario di atas terhadap model yang benar-benar dipakai.
