import type { CakraEvent } from '../types/event';
import { photosData } from './photos';

export const eventsData: CakraEvent[] = [
  {
    id: '17-agustus-2026',
    slug: '17-agustus-2026',
    title: 'Pesta Kemerdekaan 17 Agustus 2026',
    subtitle: 'Merajut Semangat Kebangsaan, Mempererat Tali Persaudaraan',
    date: '17 Agustus 2026',
    location: 'Wilayah & Lapangan Utama Cakra',
    category: 'Peringatan Hari Besar',
    coverImage: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=1200&auto=format&fit=crop',
    description: 'Rangkaian perayaan 17 Agustus menyajikan pawai obor, beragam lomba antargenerasi, pentas seni budaya, hingga malam puncak penuh semarak.',
    fullStory: `Perayaan Hari Ulang Tahun Kemerdekaan Republik Indonesia ke-81 di lingkungan Cakra berlangsung sangat meriah dan menyatukan seluruh elemen warga dari anak-anak hingga sesepuh.

Dimulai sejak awal bulan Agustus dengan dekorasi merah putih dan pemasangan ratusan pernak-pernik desa, puncak rangkaian dimulai pada malam 16 Agustus dengan Pawai Obor Kemerdekaan. Lebih dari 150 pemuda dan pemudi berbaris rapi mengelilingi jalan desa menyanyikan lagu-lagu perjuangan.

Pada tanggal 17 Agustus pagi, diadakan Senam Bersama Kemerdekaan disusul pelaksanaan berbagai lomba tradisional seperti Tarik Tambang, Panjat Pinang, Lomba Makan Kerupuk, dan Balap Karung Helm.

Sebagai penutup, Malam Puncak Panggung Seni menampilkan bakat musikalisasi puisi, tarian daerah modern, hingga pertunjukan kembang api megah yang mewarnai langit malam Cakra.`,
    stats: {
      participants: '350+ Warga',
      photosCount: 24,
      duration: '3 Hari'
    },
    timeline: [
      {
        time: '16 Aug • 19:30',
        activity: 'Pawai Obor & Doa Bersama',
        description: 'Pawai menyusuri rute protokol desa diakhiri dengan doa tasyakuran.'
      },
      {
        time: '17 Aug • 07:00',
        activity: 'Senam Sehat & Lomba Anak',
        description: 'Senam masal berseragam merah putih dan pembukaan arena lomba anak.'
      },
      {
        time: '17 Aug • 14:00',
        activity: 'Lomba Utama & Panjat Pinang',
        description: 'Kompetisi sengit tarik tambang antar RT dan puncak panjat pinang.'
      },
      {
        time: '17 Aug • 19:00',
        activity: 'Malam Puncak & Panggung Seni',
        description: 'Penyerahan hadiah, penampilan seni warga, dan kembang api.'
      }
    ],
    photos: photosData.filter(p => p.eventSlug === '17-agustus-2026')
  },
  {
    id: 'ramadan-2026',
    slug: 'ramadan-2026',
    title: 'Cakra Ramadan Harmony',
    subtitle: 'Berbagi Kehangatan dan Keberkahan di Bulan Suci',
    date: '24 Maret 2026',
    location: 'Halaman & Masjid Cakra',
    category: 'Keagamaan & Sosial',
    coverImage: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1200&auto=format&fit=crop',
    description: 'Program buka puasa bersama, pembagian 500 paket takjil gratis, serta santunan anak yatim Piatu.',
    fullStory: `Cakra Ramadan Harmony hadir sebagai wadah mempererat silaturahmi di bulan suci Ramadan. 

Anggota perkumpulan Cakra bergotong royong menyiapkan takjil segar yang dibagikan secara gratis kepada para pengendara dan warga sekitar. Acara dilanjutkan dengan ceramah keagamaan, buka puasa bersama, dan santunan untuk anak yatim Piatu.`,
    stats: {
      participants: '200+ Warga',
      photosCount: 16,
      duration: '1 Hari'
    },
    timeline: [
      {
        time: '16:00',
        activity: 'Persiapan & Packaging Takjil',
        description: 'Tim relawan Cakra meracik 500 porsi takjil segar.'
      },
      {
        time: '17:15',
        activity: 'Aksi Berbagi On The Street',
        description: 'Pembagian takjil di simpang jalan utama.'
      },
      {
        time: '18:00',
        activity: 'Buka Puasa & Ramah Tamah',
        description: 'Makan malam bersama dan penyerahan santunan.'
      }
    ],
    photos: photosData.filter(p => p.eventSlug === 'ramadan-2026')
  },
  {
    id: 'sumpah-pemuda-2025',
    slug: 'sumpah-pemuda-2025',
    title: 'Malam Akrab Sumpah Pemuda',
    subtitle: 'Menyala Bersama: Inovasi, Jiwa Muda, dan Kolaborasi',
    date: '28 Oktober 2025',
    location: 'Camp Ground Cakra',
    category: 'Kepemudaan',
    coverImage: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=1200&auto=format&fit=crop',
    description: 'Camping malam, api unggun, sarasehan pemuda, dan pertunjukan akustik di alam terbuka.',
    fullStory: `Dalam rangka memperingati Hari Sumpah Pemuda, Cakra menyelenggarakan malam akrab luar ruangan di area camp ground. Acara diisi dengan sesi bertukar pikiran mengenai proyek sosial mendatang, penampilan musik akustik di sekeliling api unggun, dan deklarasi pemuda Cakra.`,
    stats: {
      participants: '85 Pemuda',
      photosCount: 18,
      duration: '2 Hari'
    },
    photos: photosData.filter(p => p.eventSlug === 'sumpah-pemuda-2025')
  }
];
