export type Product = {
  slug: string;
  name: string;
  category: string;
  image: string;
  imageAlt: string;
  price: number;
  availability: "ready" | "preorder";
  description: string;
  detail: string;
  features: string[];
  specifications: { label: string; value: string }[];
};

export const PRODUCTS: Product[] = [
  {
    slug: "jam-weker",
    name: "Jam Weker Bambu",
    category: "Perabot Rumah",
    image: "/images/product-alarm-clock.webp",
    imageAlt: "Jam weker dengan bodi bambu bernuansa alami",
    price: 500000,
    availability: "ready",
    description:
      "Hadirkan ketenangan nuansa alami di meja nakas Anda. Dengan bodi bambu pilihan yang hangat dan desain minimalis, jam weker ini membantu Anda memulai pagi tepat waktu tanpa perlu bergantung pada layar ponsel. Serat bambunya yang unik menjadikannya aksen dekoratif yang estetik untuk kamar tidur maupun ruang kerja.",
    detail:
      "Dibuat dari bambu olahan yang dihaluskan dengan rapi untuk menonjolkan serat alaminya. Dilengkapi mesin jam yang presisi serta tombol pengaturan alarm yang praktis digunakan sehari-hari.",
    features: [
      "Bodi dari bambu pilihan dengan serat alami yang unik",
      "Desain minimalis yang hangat untuk berbagai gaya interior",
      "Mesin sweep movement yang halus dan tidak berisik saat tidur",
      "Dering alarm jernih untuk membantu bangun tepat waktu",
    ],
    specifications: [
      { label: "Bahan utama", value: "Bambu olahan (laminasi) & kaca bening" },
      { label: "Dimensi", value: "10 cm x 10 cm x 4,5 cm (estimasi)" },
      { label: "Berat", value: "250 gram (estimasi)" },
      { label: "Mekanisme", value: "Analog quartz (silent sweep)" },
      { label: "Sumber daya", value: "1x baterai AA (belum termasuk)" },
      {
        label: "Penggunaan",
        value: "Kamar tidur, meja kerja, dekorasi ruangan",
      },
    ],
  },
  {
    slug: "keranjang-bambu-mini",
    name: "Keranjang Bambu Mini",
    category: "Kerajinan Lokal",
    image: "/images/product-1.webp",
    imageAlt: "Keranjang anyaman bambu berukuran kecil dengan pegangan",
    price: 85000,
    availability: "ready",
    description:
      "Dengan pegangan yang kokoh dan desain yang menawan, keranjang ini adalah teman setia Anda untuk berbagai keperluan. Gunakan sebagai keranjang piknik, wadah penyimpanan buah, tempat majalah, atau bahkan sebagai pot tanaman indoor yang gaya. Fungsionalitasnya yang luwes menjadikannya item yang wajib dimiliki di setiap rumah.",
    detail:
      "Dibuat dengan teknik anyaman sederhana yang menonjolkan karakter bambu. Bentuknya ringan dan mudah dipadukan sebagai wadah serbaguna di rumah.",
    features: [
      "Bambu tali pilihan dari kebun warga",
      "Ringan dan serbaguna",
      "Dibuat oleh pengrajin lokal",
    ],
    specifications: [
      { label: "Bahan utama", value: "Bambu tali" },
      { label: "Dimensi", value: "30 cm x 25 cm" },
      { label: "Berat", value: "450 gram" },
      { label: "Teknik pengerjaan", value: "100% anyaman tangan" },
      { label: "Kapasitas beban", value: "3 kg" },
      { label: "Penggunaan", value: "Keranjang piknik, wadah penyimpanan" },
    ],
  },
  {
    slug: "keranjang-lampu-bamboe",
    name: "Keranjang Lampu Bamboe",
    category: "Kerajinan Lokal",
    image: "/images/product-2.webp",
    imageAlt: "Kap lampu anyaman bambu yang menyala hangat",
    price: 145000,
    availability: "ready",
    description:
      "Kap lampu anyaman bambu yang menghadirkan cahaya hangat dan suasana alami, dengan pola anyaman renggang yang menyebarkan cahaya secara merata ke seluruh ruangan.",
    detail:
      "Pola anyamannya membiarkan cahaya menyebar lembut ke ruangan. Cocok menjadi aksen dekorasi untuk ruang keluarga, teras, maupun penginapan.",
    features: [
      "Anyaman bambu natural",
      "Cahaya hangat",
      "Aksen dekorasi ruangan",
    ],
    specifications: [
      { label: "Bahan utama", value: "Bambu natural" },
      { label: "Diameter", value: "28 cm" },
      { label: "Fitting lampu", value: "E27 (tanpa bohlam)" },
      { label: "Teknik pengerjaan", value: "Anyaman tangan" },
      { label: "Penggunaan", value: "Ruang keluarga, teras, penginapan" },
    ],
  },
  {
    slug: "produk-bambu-wanadesa",
    name: "Produk Bambu Wanadesa",
    category: "Kerajinan Lokal",
    image: "/images/product-3.webp",
    imageAlt: "Aneka produk kerajinan bambu Bamboe Wanadesa",
    price: 120000,
    availability: "ready",
    description:
      "Karya bambu pilihan dari Bamboe Wanadesa untuk melengkapi ruang dengan nuansa organik, mulai dari wadah meja hingga hiasan dinding.",
    detail:
      "Setiap karya dibuat dengan perhatian pada material dan detail anyaman. Pilih produk yang paling sesuai untuk membawa suasana Bamboe Wanadesa ke rumah Anda.",
    features: [
      "Material bambu alami",
      "Karakter unik di setiap karya",
      "Mendukung pengrajin lokal",
    ],
    specifications: [
      { label: "Bahan utama", value: "Bambu alami" },
      { label: "Karakter", value: "Unik di setiap karya" },
      { label: "Finishing", value: "Minyak kayu alami" },
      { label: "Teknik pengerjaan", value: "Dibuat oleh pengrajin lokal" },
      { label: "Penggunaan", value: "Dekorasi dan perlengkapan hunian" },
    ],
  },
  {
    slug: "kursi-anyaman-bambu",
    name: "Kursi Anyaman Bambu",
    category: "Perabot Rumah",
    image:
      "https://images.unsplash.com/photo-1639662436912-b15748f43b61?auto=format&fit=crop&w=1000&h=1000&q=70",
    imageAlt: "Kursi anyaman rendah berwarna alami di depan dinding putih",
    price: 475000,
    availability: "preorder",
    description:
      "Kursi rendah bermaterial bambu dan rotan untuk teras maupun ruang tamu bergaya tropis. Rangka kokohnya menahan beban hingga 110 kilogram dengan sandaran yang tetap lentur.",
    detail:
      "Pengerjaan memakan waktu sekitar tujuh hari kerja karena setiap simpul anyaman dikencangkan dua kali. Warna alami berasal dari pelapisan minyak kayu, bukan pewarna sintetis.",
    features: [
      "Rangka bambu dan rotan",
      "Finishing minyak kayu alami",
      "Dibuat berdasarkan pesanan",
    ],
    specifications: [
      { label: "Bahan utama", value: "Bambu petung dan rotan" },
      { label: "Dimensi", value: "52 cm x 48 cm x 70 cm" },
      { label: "Berat", value: "4,2 kilogram" },
      { label: "Kapasitas beban", value: "110 kilogram" },
      { label: "Waktu pengerjaan", value: "7 hari kerja" },
      { label: "Penggunaan", value: "Ruang tamu, teras, kafe" },
    ],
  },
  {
    slug: "kap-lampu-anyaman-edison",
    name: "Kap Lampu Anyaman Edison",
    category: "Dekorasi Rumah",
    image:
      "https://images.unsplash.com/photo-1763054759391-555f919e814b?auto=format&fit=crop&w=1000&h=1000&q=70",
    imageAlt: "Kap lampu anyaman dengan bohlam Edison yang menyala",
    price: 235000,
    availability: "ready",
    description:
      "Kap lampu gantung dengan pola anyaman rapat yang memproyeksikan bayangan radial ke langit-langit, dirancang untuk bohlam Edison dengan cahaya kuning hangat.",
    detail:
      "Tinggi total 42 sentimeter termasuk kabel anyam sepanjang 1,5 meter, sehingga aman digantung di plafon tinggi maupun di bawah kanopi.",
    features: [
      "Bayangan radial di langit-langit",
      "Kabel anyam 1,5 meter",
      "Cocok untuk lampu gantung tunggal",
    ],
    specifications: [
      { label: "Bahan utama", value: "Bambu apus" },
      { label: "Diameter", value: "32 cm" },
      { label: "Tinggi total", value: "42 cm" },
      { label: "Fitting lampu", value: "E27 (tanpa bohlam)" },
      { label: "Panjang kabel", value: "1,5 meter" },
    ],
  },
  {
    slug: "set-keranjang-penyimpanan",
    name: "Set Keranjang Penyimpanan",
    category: "Perlengkapan Rumah Tangga",
    image:
      "https://images.unsplash.com/photo-1601330862030-1e08c703ac04?auto=format&fit=crop&w=1000&h=1000&q=70",
    imageAlt: "Tiga keranjang anyaman berukuran berbeda di atas meja putih",
    price: 320000,
    availability: "ready",
    description:
      "Tiga keranjang bersarang berukuran kecil, sedang, dan besar untuk merapikan dapur, kamar mandi, atau rak penyimpanan. Tumpuk bersarang agar tidak memakan ruang saat tidak dipakai.",
    detail:
      "Setiap keranjang dilapisi pernis bening agar mudah dibersihkan dari percikan air, sehingga tetap awet diarea basah seperti dapur dan kamar mandi.",
    features: [
      "Tiga ukuran bersarang",
      "Lapisan pernis bening",
      "Mudah dibersihkan",
    ],
    specifications: [
      { label: "Bahan utama", value: "Bambu dan rotan" },
      { label: "Ukuran", value: "Kecil 18 cm, sedang 24 cm, besar 30 cm" },
      { label: "Berat set", value: "1,1 kilogram" },
      { label: "Finishing", value: "Pernis bening" },
      { label: "Penggunaan", value: "Dapur, kamar mandi, rak penyimpanan" },
    ],
  },
];

export function getProduct(slug: string) {
  return PRODUCTS.find((product) => product.slug === slug);
}
