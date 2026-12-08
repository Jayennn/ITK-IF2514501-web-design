export type NewsItem = {
  slug: string;
  title: string;
  category: string;
  date: string;
  image: string;
  alt: string;
  excerpt: string;
};

export const NEWS: NewsItem[] = [
  {
    slug: "dermaga-perahu-baru",
    title: "Dermaga Perahu Baru Selesai Dibangun",
    category: "Pengumuman",
    date: "2026-11-10",
    image:
      "https://images.unsplash.com/photo-1555702099-bfe91101bfba?auto=format&fit=crop&w=900&h=900&q=70",
    alt: "Perahu kayu bersandar di dermaga kayu dikelilingi pepohonan",
    excerpt:
      "Dermaga sepanjang 18 meter di sisi utara waduk mulai dioperasikan, menambah dua titik naik perahu dan memangkas waktu tunggu pengunjung.",
  },
  {
    slug: "festival-bambu-balikpapan-2026",
    title: "Festival Bambu Balikpapan 2026 Digelar Akhir November",
    category: "Acara",
    date: "2026-11-02",
    image:
      "https://images.unsplash.com/photo-1717060773524-e4a73c4b014a?auto=format&fit=crop&w=900&h=900&q=70",
    alt: "Setapak tanah di antara rumpun bambu tinggi",
    excerpt:
      "Pameran kerajinan, demo anyaman, dan pasar kuliner warga akan memenuhi area utama selama tiga hari, dengan panggung musik bambu di malam terakhir.",
  },
  {
    slug: "paket-camping-musim-hujan",
    title: "Paket Camping Musim Hujan: Tenda Beratap Tambahan",
    category: "Fasilitas",
    date: "2026-10-21",
    image:
      "https://images.unsplash.com/photo-1613487700156-bbde37f69132?auto=format&fit=crop&w=900&h=900&q=70",
    alt: "Tenda kubah warna-warni di dalam hutan pada siang hari",
    excerpt:
      "Seluruh tenda kini dipasang di atas platform kayu dan dilengkapi flysheet ekstra, sehingga menginap tetap nyaman saat hujan turun.",
  },
  {
    slug: "riset-bambu-material-itk",
    title: "Kolaborasi dengan ITK: Riset Bambu sebagai Material Bangunan",
    category: "Kolaborasi",
    date: "2026-10-04",
    image:
      "https://images.unsplash.com/photo-1764516523912-df5cba96d5b6?auto=format&fit=crop&w=900&h=900&q=70",
    alt: "Batang bambu tinggi dengan dedaunan hijau di dalam hutan",
    excerpt:
      "Dosen dan mahasiswa Institut Teknologi Kalimantan mengukur kuat tekan lima spesies bambu lokal untuk alternatif struktur bangunan ringan.",
  },
  {
    slug: "kelas-edukasi-bambu-sabtu",
    title: "Kelas Edukasi Bambu Dibuka Setiap Sabtu",
    category: "Edukasi",
    date: "2026-09-19",
    image:
      "https://images.unsplash.com/photo-1586281010691-f9da4be5b1f7?auto=format&fit=crop&w=900&h=900&q=70",
    alt: "Tangan seseorang memegang bibit tanaman hijau",
    excerpt:
      "Program dua jam untuk pelajar: mengenal jenis bambu, menyemai bibit, hingga praktik anyaman dasar bersama pengrajin Kampung Pati.",
  },
  {
    slug: "gerbang-dan-area-parkir",
    title: "Gerbang Baru dan Area Parkir Diperluas",
    category: "Fasilitas",
    date: "2026-08-30",
    image:
      "https://images.unsplash.com/photo-1762883717957-2655004e36f2?auto=format&fit=crop&w=900&h=900&q=70",
    alt: "Pintu kayu terbuka memperlihatkan dedaunan taman yang rimbun",
    excerpt:
      "Kapasitas parkir bertambah menjadi 120 kendaraan roda dua dan 26 roda empat, dengan jalur khusus untuk bus rombongan sekolah.",
  },
];

export function getNews(slug: string) {
  return NEWS.find((item) => item.slug === slug);
}
