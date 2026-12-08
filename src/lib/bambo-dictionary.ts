export type BambooEntry = {
  slug: string;
  commonName: string;
  scientificName: string;
  image: string;
  imageAlt: string;
  origin: string;
  habitat: string;
  /** Typical mature height, e.g. `15–20 m`. */
  maxHeight: string;
  /** Typical culm diameter, e.g. `8–10 cm`. */
  culmDiameter: string;
  description: string;
  uses: string[];
  characteristics: string[];
};

export const BAMBOO_ENTRIES: BambooEntry[] = [
  {
    slug: "bambu-gula",
    commonName: "Bambu Gula",
    scientificName: "Gigantochloa apus",
    image:
      "https://images.unsplash.com/photo-1532920161727-344adb090f7f?auto=format&fit=crop&w=1000&h=1000&q=70",
    imageAlt: "Rumpun bambu tumbuh rapat di alam terbuka",
    origin: "Asia Tenggara",
    habitat: "Lereng bukit dan tepi aliran air, 100–800 mdpl",
    maxHeight: "15–20 m",
    culmDiameter: "8–10 cm",
    description:
      "Bambu Gula adalah spesies bambu yang berasal dari wilayah Asia Tenggara. Bambu ini dapat tumbuh hingga mencapai ketinggian sekitar 15–20 meter, dengan batang yang lurus dan berdiameter sekitar 8–10 cm. Bambu Gula memiliki warna batang yang khas, yaitu kuning kecoklatan atau keemasan dengan bintik-bintik hitam pada bagian atas batangnya.",
    uses: [
      "Bahan anyaman keranjang",
      "Rangka mebel ringan",
      "Bilah bilah untuk atap",
    ],
    characteristics: [
      "Warna batang bervariasi dari kuning pucat hingga coklat muda yang hangat.",
      "Batangnya lurus dengan diameter sekitar 8–10 cm.",
      "Dapat tumbuh hingga mencapai ketinggian sekitar 15–20 meter.",
      "Daunnya berukuran kecil dan berwarna hijau tua.",
      "Rebung mudanya dapat diolah menjadi sayur.",
      "Tumbuh optimal pada tanah lembap dengan drainase baik.",
    ],
  },
  {
    slug: "bambu-betung",
    commonName: "Bambu Betung",
    scientificName: "Dendrocalamus asper",
    image:
      "https://images.unsplash.com/photo-1768425245014-2d9855bf4a65?auto=format&fit=crop&w=1000&h=1000&q=70",
    imageAlt: "Tampak dekat batang bambu tebal dengan tekstur ruas",
    origin: "Asia Tenggara dan Asia Selatan",
    habitat: "Tanah aluvial di tepi sungai dan kebun campuran",
    maxHeight: "20–30 m",
    culmDiameter: "10–18 cm",
    description:
      "Bambu Betung dikenal karena batangnya yang besar dan tebal sehingga menjadi salah satu bambu bangunan paling dicari. Ruasnya berjarak lebar, ditumbuhi bulu cokelat halus saat muda, dan berubah menjadi hijau pucat setelah dewasa.",
    uses: [
      "Tiang dan rangka bangunan",
      "Saluran air dan talang",
      "Rebung untuk sayur",
    ],
    characteristics: [
      "Batang berukuran besar dengan dinding culm tebal.",
      "Permukaan ruas muda tertutup bulu cokelat halus.",
      "Ruas bawah lebih panjang dibanding ruas atas.",
      "Tahan terhadap beban tekan sehingga cocok untuk struktur.",
      "Menghasilkan rebung paling banyak pada awal musim hujan.",
      "Membutuhkan ruang tumbuh yang lapang karena rumpunnya melebar.",
    ],
  },
  {
    slug: "bambu-hitam",
    commonName: "Bambu Hitam",
    scientificName: "Gigantochloa atroviolacea",
    image:
      "https://images.unsplash.com/photo-1532884928231-ef40895eb654?auto=format&fit=crop&w=1000&h=1000&q=70",
    imageAlt: "Batang bambu gelap di antara rumpun bambu lain",
    origin: "Jawa bagian barat dan tengah",
    habitat: "Pegunungan rendah dengan curah hujan tinggi",
    maxHeight: "12–15 m",
    culmDiameter: "6–10 cm",
    description:
      "Bambu Hitam memiliki warna batang keunguan hingga hitam mengilap yang membuatnya istimewa sebagai bahan alat musik dan mebel. Warna pekat ini muncul paling jelas pada batang yang sudah berumur lebih dari dua tahun.",
    uses: [
      "Badan dan bilah alat musik",
      "Mebel mewah dan interior",
      "Kerajinan tangan bernilai tinggi",
    ],
    characteristics: [
      "Warna batang keunguan hingga hitam mengilap saat dewasa.",
      "Dinding batang relatif tipis namun lentur.",
      "Percabangan muncul mulai ruas tengah ke atas.",
      "Bunyi ketukannya nyaring sehingga dipakai untuk alat musik.",
      "Pertumbuhan rumpun lebih rapat dibanding bambu betung.",
      "Perlu penjemuran bertahap agar warna tidak pudar.",
    ],
  },
  {
    slug: "bambu-kuning",
    commonName: "Bambu Kuning",
    scientificName: "Bambusa vulgaris var. striata",
    image:
      "https://images.unsplash.com/photo-1744196420055-8c1481761649?auto=format&fit=crop&w=1000&h=1000&q=70",
    imageAlt: "Batang bambu kuning dengan garis hijau dan hitam",
    origin: "Asia Tenggara",
    habitat: "Pekarangan, tepi jalan, dan tanah terbuka yang cukup matahari",
    maxHeight: "10–15 m",
    culmDiameter: "4–10 cm",
    description:
      "Bambu Kuning mudah dikenali dari batangnya yang berwarna kuning dengan garis-garis hijau memanjang. Selain memperkuat lereng, rumpunnya sering dijadikan penanda batas lahan dan tanaman hias di pekarangan.",
    uses: [
      "Tanaman hias dan pembatas lahan",
      "Bahan kerajinan ringan",
      "Penahan erosi lereng",
    ],
    characteristics: [
      "Batang kuning dengan garis hijau memanjang tak beraturan.",
      "Cabang muda dapat muncul di hampir setiap ruas.",
      "Ketinggian sedang dan diameter batang lebih kecil.",
      "Cocok tumbuh di lahan terbuka dengan sinar matahari penuh.",
      "Rumpunnya rapat sehingga efektif menahan tanah.",
      "Kurang cocok untuk struktur bangunan karena dindingnya tipis.",
    ],
  },
  {
    slug: "bambu-duri",
    commonName: "Bambu Duri",
    scientificName: "Bambusa blumeana",
    image:
      "https://images.unsplash.com/photo-1525124480298-565f20ea00ae?auto=format&fit=crop&w=1000&h=1000&q=70",
    imageAlt: "Tampilan dekat rumpun bambu berduri rapat",
    origin: "Asia Tenggara maritim",
    habitat: "Tanah kering hingga lembap, sering ditanam sebagai pagar hidup",
    maxHeight: "8–20 m",
    culmDiameter: "6–10 cm",
    description:
      "Bambu Duri menghasilkan percabangan yang mengeras menjadi duri tajam dan saling menyilang, sehingga menjadi pagar hidup alami yang kuat. Meski sulit dipanen, batangnya termasuk awet dan tahan rayap.",
    uses: [
      "Pagar hidup alami",
      "Bahan bangunan tahan rayap",
      "Batang untuk tiang jemuran",
    ],
    characteristics: [
      "Percabangan bawah tumbuh mengeras menjadi duri.",
      "Pertumbuhan rumpun sangat rapat dan saling menyilang.",
      "Batang muda berwarna hijau muda, mengeras seiring usia.",
      "Tahan terhadap tanah kering dan angin kencang.",
      "Ampas batangnya awet karena kandungan pati yang rendah.",
      "Pemanenan memerlukan sarung tangan dan alat pemotong panjang.",
    ],
  },
  {
    slug: "bambu-cendani",
    commonName: "Bambu Cendani",
    scientificName: "Gigantochloa pruriens",
    image:
      "https://images.unsplash.com/photo-1586581277029-5769487f3881?auto=format&fit=crop&w=1000&h=1000&q=70",
    imageAlt: "Pohon bambu hijau di halaman pada siang hari",
    origin: "Sumatera dan Kalimantan",
    habitat: "Hutan sekunder dan tepi aliran sungai kecil",
    maxHeight: "8–12 m",
    culmDiameter: "4–6 cm",
    description:
      "Bambu Cendani berbatang ramping dengan permukaan kasar dan berbulu halus saat muda. Ukurannya yang kecil membuatnya mudah dibelah menjadi bilah tipis untuk kerajinan halus dan gagang alat rumah tangga.",
    uses: [
      "Bilah tipis untuk kerajinan halus",
      "Gagang alat rumah tangga",
      "Bahan anyaman hiasan dinding",
    ],
    characteristics: [
      "Batang ramping dengan ruas rapat dan berbulu halus.",
      "Warna batang hijau muda hingga hijau tua.",
      "Mudah dibelah menjadi bilah tipis yang lentur.",
      "Tumbuh cepat pada tanah lembap di tepi aliran air.",
      "Sering dipakai pengrajin untuk produk berukuran kecil.",
      "Perlu perlakuan anti-jamur karena kadar airnya tinggi.",
    ],
  },
];

export function getBambooEntry(slug: string) {
  return BAMBOO_ENTRIES.find((entry) => entry.slug === slug);
}
