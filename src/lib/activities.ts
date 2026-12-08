export type Activity = {
  slug: string;
  title: string;
  category: string;
  /** ISO 8601 calendar date, formatted for display with `formatDate`. */
  date: string;
  image: string;
  alt: string;
  excerpt: string;
  description: string;
  highlights: string[];
};

export const ACTIVITIES: Activity[] = [
  {
    slug: "workshop-manajemen-usaha",
    title: "Workshop Manajemen Usaha Warga Kampung Pati",
    category: "Pelatihan",
    date: "2026-09-12",
    image:
      "https://images.unsplash.com/photo-1792411269305-b5bcdd572738?auto=format&fit=crop&w=1000&h=600&q=70",
    alt: "Peserta duduk melingkar mendengarkan pemateri di depan flipchart",
    excerpt:
      "Tiga puluh pengelola warung dan homestay mengikuti pelatihan pembukuan sederhana serta strategi penetapan harga selama dua hari.",
    description:
      "Selama dua hari, tiga puluh pelaku usaha di sekitar kawasan mengikuti sesi pembukuan sederhana, penyusunan harga paket, dan pemasaran lewat media sosial. Materi disusun bersama pendamping dari Dinas Pariwisata Balikpapan dan ditutup dengan simulasi melayani rombongan pengunjung.",
    highlights: [
      "30 peserta dari 12 usaha warga",
      "Modul pembukuan dan penetapan harga",
      "Simulasi pelayanan rombongan",
    ],
  },
  {
    slug: "pelatihan-anyaman-bambu",
    title: "Pelatihan Anyaman Bambu untuk Pengrajin Baru",
    category: "Pelatihan",
    date: "2026-08-16",
    image:
      "https://images.unsplash.com/photo-1768902406144-a348c559c73c?auto=format&fit=crop&w=1000&h=600&q=70",
    alt: "Tangan sedang menganyam keranjang tradisional",
    excerpt:
      "Dua belas pemuda belajar menyiapkan bilah bambu, menganyam dasar keranjang, hingga menyelesaikan produk siap jual dalam tiga kali pertemuan.",
    description:
      "Pengrajin senior dari Karang Joang mengajarkan tahapan menganyam dari nol: memilih batang bambu berumur tiga tahun, membelah bilah, merendam agar lentur, hingga mengunci simpul terakhir. Setiap peserta menyelesaikan satu keranjang yang langsung dipajang di galeri desa.",
    highlights: [
      "12 peserta, 3 pertemuan",
      "Bahan bambu dari kebun desa",
      "Hasil karya dipajang di galeri",
    ],
  },
  {
    slug: "aksi-bersih-waduk-manggar",
    title: "Aksi Bersih Waduk Manggar",
    category: "Lingkungan",
    date: "2026-07-19",
    image:
      "https://images.unsplash.com/photo-1758599668932-484f54cdf48f?auto=format&fit=crop&w=1000&h=600&q=70",
    alt: "Relawan mengumpulkan sampah di tepi sungai",
    excerpt:
      "Enam puluh relawan mengangkut 214 kilogram sampah anorganik dari tepian waduk, dibagi menjadi sembilan titik pungut.",
    description:
      "Kegiatan dimulai pukul 06.30 dari dermaga utama dan menyebar ke sembilan titik tepian. Selain memungut sampah, relawan memasang tiga papan imbauan baru dan mencatat jenis sampah terbanyak untuk bahan evaluasi pengelolaan berikutnya.",
    highlights: [
      "60 relawan, 9 titik pungut",
      "214 kilogram sampah terangkut",
      "3 papan imbauan terpasang",
    ],
  },
  {
    slug: "penanaman-bibit-bambu",
    title: "Penanaman 1.000 Bibit Bambu di Zona Konservasi",
    category: "Konservasi",
    date: "2026-06-21",
    image:
      "https://images.unsplash.com/photo-1590682680695-43b964a3ae17?auto=format&fit=crop&w=1000&h=600&q=70",
    alt: "Tangan menanam bibit hijau di dalam tanah",
    excerpt:
      "Seribu bibit dari lima spesies bambu lokal ditanam di zona konservasi seluas 1,2 hektar bersama pelajar dan komunitas lingkungan.",
    description:
      "Zona konservasi di sisi barat kawasan ditanami lima spesies bambu lokal dengan jarak tanam lima meter. Setiap bibit diberi penanda nomor agar pertumbuhannya dapat dicatat petugas setiap tiga bulan dan dipakai sebagai bahan edukasi pengunjung.",
    highlights: [
      "1.000 bibit, 5 spesies lokal",
      "Lahan konservasi 1,2 hektar",
      "Pemantauan berkala tiap 3 bulan",
    ],
  },
  {
    slug: "camping-keluarga-waduk",
    title: "Camping Keluarga di Tepi Waduk",
    category: "Rekreasi",
    date: "2026-05-30",
    image:
      "https://images.unsplash.com/photo-1587547131116-a0655a526190?auto=format&fit=crop&w=1000&h=600&q=70",
    alt: "Deretan tenda bercahaya di malam hari",
    excerpt:
      "Sembilan puluh enam peserta menginap dalam satu malam dengan api unggun, jelajah malam berpemandu, dan sarapan bersama warga.",
    description:
      "Malam camping dibuka dengan jelajah berpemandu mengenal suara burung dan serangga hutan bambu, dilanjutkan api unggun serta pemutaran film pendek tentang Waduk Manggar. Paginya peserta menikmati sarapan khas warga sebelum menanam satu bibit bambu sebagai kenang-kenangan.",
    highlights: [
      "96 peserta, 24 tenda",
      "Jelajah malam berpemandu",
      "Satu bibit bambu per tenda",
    ],
  },
  {
    slug: "susur-hutan-bambu",
    title: "Susur Hutan Bambu Bersama Pemandu Warga",
    category: "Wisata Alam",
    date: "2026-04-26",
    image:
      "https://images.unsplash.com/photo-1758438919146-f3f59a6d2544?auto=format&fit=crop&w=1000&h=600&q=70",
    alt: "Seseorang berjalan di hutan berkabut dengan berkas sinar matahari",
    excerpt:
      "Rute 2,4 kilometer menyusuri rumpun bambu berumur puluhan tahun, dibuka setiap akhir pekan dengan pemandu dari Kampung Pati.",
    description:
      "Rute susur dimulai pukul 07.00 saat kabut masih menempel di rumpun bambu. Pemandu menjelaskan cara membedakan spesies dari bentuk ruas dan warna batang, sekaligus praktik memanen rebung secara lestari sebelum kembali ke area utama.",
    highlights: [
      "Rute 2,4 kilometer",
      "Setiap Sabtu dan Minggu",
      "Pemandu warga Kampung Pati",
    ],
  },
];

export function getActivity(slug: string) {
  return ACTIVITIES.find((activity) => activity.slug === slug);
}
