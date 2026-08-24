# CAKRA Photo Architecture & Folder Setup

Sistem floating memory wall CAKRA menggunakan data array terstruktur dari `src/data/photos.ts`.

Untuk menambahkan atau mengganti seluruh foto dokumentasi asli Anda:

## 1. Simpan file foto Anda di folder:
- `public/photos/17an/` (Foto Perayaan 17 Agustus, Pawai Obor, Panjat Pinang, Tarik Tambang, Malam Puncak)
- `public/photos/ramadan/` (Foto Buka Puasa, Pembagian Takjil, Santunan)
- `public/photos/sumpah-pemuda/` (Foto Camping, Api Unggul, Sarasehan)
- `public/photos/kegiatan/` (Foto Kebersamaan & Acara Lainnya)

## 2. Daftarkan path foto di `src/data/photos.ts`:
Contoh:
```typescript
{
  id: 1,
  src: "/photos/17an/foto-puncak-01.jpg",
  title: "Malam Puncak Kemerdekaan",
  event: "17 Agustus 2026",
  eventSlug: "17-agustus-2026",
  date: "17 Agustus 2026",
  location: "Panggung Utama Cakra",
  category: "17an",
  size: "large",
  rotation: -4,
  depth: 5, // Kedalaman 1-5 (5 paling depan & paling responsif terhadap mouse)
}
```

Semua animasi floating, parallax mouse, proximity detection, dan fullscreen lightbox viewer akan bekerja secara otomatis tanpa perlu mengubah komponen UI!
