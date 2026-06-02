# Sandukasi 🌤️

**Platform Belajar dan Berbagi Ilmu Berbasis Komunitas**

> Tempat bersandar dan bertumbuh dalam ilmu — belajar, mengajar, dan berbagi secara terbuka.

Prototype antarmuka (IMK) untuk platform edukasi komunitas Sandukasi. Dibangun
dengan React + Vite + Tailwind CSS v4, menampilkan UI bersih, modern, dan inklusif
dengan warna biru langit & putih, responsif untuk desktop maupun mobile.

---

## ✨ Fitur (sesuai dokumen perencanaan)

| Halaman | Deskripsi |
|---|---|
| **Landing Page** | Hero, statistik platform, fitur unggulan, materi & artikel pilihan, alur berbagi ilmu. |
| **Materi** | Daftar materi per kategori, pencarian, sortir, filter. |
| **Detail Materi** | Konten lengkap + referensi, **beri rating bintang**, dan **kolom komentar**. |
| **Artikel** | Jelajah artikel, filter topik, tab Terbaru/Populer/**Tersimpan**, **simpan favorit**. |
| **Detail Artikel** | Bacaan penuh, suka, simpan, dan **bagikan** (salin tautan). |
| **Tulis Konten** | Wizard 4 langkah: pilih jenis → tulis (editor + tag + thumbnail) → **pratinjau** → publikasi/draf. |
| **Forum Diskusi** | Daftar topik, buat topik baru, upvote, filter terbaru/populer/terjawab. |
| **Detail Forum** | Pertanyaan, jawaban, upvote, jawaban terpilih, tulis jawaban. |
| **Profil** | Statistik kontribusi, konten saya (+ draf), koleksi tersimpan, lini masa aktivitas. |

Interaksi seperti rating, komentar, simpan favorit, draf tulisan, dan upvote
**tersimpan di browser** (localStorage), sehingga prototype terasa nyata.

---

## 🚀 Cara Menjalankan

```bash
npm install      # pasang dependency (sekali saja)
npm run dev      # jalankan mode pengembangan → http://localhost:5173
```

Build untuk produksi:

```bash
npm run build    # hasil di folder dist/
npm run preview  # pratinjau hasil build
```

---

## 🎨 Desain

- **Warna**: biru langit (`sky`) dominan di atas latar putih-krem hangat (`paper`).
- **Tipografi**: *Fraunces* (display/judul) + *Plus Jakarta Sans* (teks).
- **Motion**: animasi masuk bertahap, kartu melayang, micro-interaction halus.
- **Aksesibilitas**: fokus terlihat, kontras terjaga, navigasi mobile penuh.

## 🧱 Teknologi

React 18 · Vite 5 · React Router 6 · Tailwind CSS v4 · Framer Motion · Lucide Icons

---

*Dibuat oleh Ihsan Ramadhan — 12409031030056 · Perencanaan Project IMK: Sandukasi*
