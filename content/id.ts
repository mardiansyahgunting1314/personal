import { CONTACT, experience, highlight, HERY_HANIPAN, MORE_PROJECTS, organizations, projects, skills, SOCIAL, toArtifacts, type PlaceNames, type StrengthKey } from "./shared";
import type { SiteContent } from "./types";

/** What each field photo shows, keyed by file name (content/photos.json). */
const PHOTO_CAPTIONS: Record<string, string> = {
  "1767448192604": "Memetakan alur data aplikasi di papan tulis.",
  "IMG_20231004_103159": "Mengenalkan dasbor web kepada tim mitra.",
  "DSC03273": "Menunjukkan cara kerja aplikasi kepada mitra.",
  "DSC03284": "Ngobrol santai bersama mitra sambil menikmati camilan.",
  "1767448015071": "Memandu satu ruangan penuh mengenal aplikasi.",
  "1767470111411": "Kunjungan lapangan: menjelaskan cara pohon dipantau.",
  "1776178418132": "Sesi pelatihan bersama tim mitra.",
  "1776178632321": "Bersama tim lapangan mitra di lokasi.",
  "20260323_050719554_iOS": "Menyimak demo Real-time Map bersama tim mitra.",
  "20260325_044654049_iOS": "Membahas kendala di lapangan bersama tim mitra.",
  "20260325_044700303_iOS": "Menjelaskan tips saat GPS lama mengunci lokasi.",
  "20260325_054100388_iOS": "Foto bersama tim mitra.",
  "20260324_051618365_iOS": "Memeriksa pohon muda di lapangan bersama tim mitra.",
  "WhatsApp_Image_2026-07-15_at_12.21.00": "Berbagi tentang kerja TREEO dengan rombongan tamu.",
  "WhatsApp_Image_2026-07-15_at_12.21.01": "Mendampingi tamu berkeliling.",
  "WhatsApp_Image_2026-12-03_at_22.39.55": "Mencoba perangkat lapangan bersama tim.",
  "WhatsApp_Image_2026-12-03_at_22.39.55_1": "Membongkar dan menyiapkan peralatan lapangan bersama.",
  "WhatsApp_Image_2026-12-03_at_22.54.15": "Mengecek hasil ukur batang pohon di aplikasi TREEO.",
  "WhatsApp_Image_2026-12-03_at_22.54.16": "Mengukur pohon pelindung di antara tanaman kopi.",
  "1767450272259": "Promosi produk di pusat perbelanjaan.",
  "1767450462000": "Di stan pameran Quick.",
  "WhatsApp_Image_2026-12-03_at_22.39.56": "Merawat traktor Quick di lokasi.",
  "WhatsApp_Image_2026-12-03_at_22.39.57": "Rehat di atas bukit di sela kunjungan lapangan.",
  "WhatsApp_Image_2026-12-03_at_22.39.56_1": "Foto bersama tim Quick di depan traktor.",
  "quick-truck-banner-makassar": "Bersama tim Quick dan spanduk Quick Truck.",
  "1767449744249": "Serah terima perlengkapan di bengkel.",
  "1767449865596": "Serah terima motor operasional beserta dokumennya.",
  "1767448633670": "Lengkap dengan perlengkapan keselamatan di tempat penimbunan kayu.",
  "1767449049378": "Mengolah data langsung di lapangan.",
  "1767449198151": "Mengukur diameter pohon (DBH) dengan pita ukur.",
  "WhatsApp_Image_2026-12-03_at_23.02.21_3": "Malam bersama rekan kerja di rumah lapangan.",
  "WhatsApp_Image_2026-12-03_at_23.02.21_2": "Foto tim dari atas, di depan kantor lapangan.",
  "1767449413255": "Memilah bibit ke dalam keranjang.",
  "1767450018751": "Briefing tim di basecamp lapangan.",
  "1767450619913": "Foto bersama pembimbing dan staf BPS Kotawaringin Timur selama program magang.",
  "WhatsApp_Image_2026-12-03_at_22.39.56_2": "Mengolah dan memeriksa dokumen survei bersama tim magang di BPS Kotawaringin Timur.",
  "WhatsApp_Image_2026-12-03_at_22.39.55_2": "Bersama rekan magang di depan kantor BPS Kotawaringin Timur, Sampit.",
  "WhatsApp_Image_2026-12-03_at_23.02.21_1": "Menyampaikan ide dalam sesi diskusi kelas selama program magang BPS.",
  "1767470916699": "Meja kerja saya saat membangun aplikasi Android.",
  "ojang-app-field-test": "Uji coba aplikasi di lapangan bersama tim di Desa Ojang, Flores.",
  "WhatsApp_Image_2026-12-03_at_23.02.24_1": "Foto bersama rekan-rekan TREEO di Bali.",
  "changi-airport-coding": "Menulis kode di sela perjalanan, di Bandara Changi.",
  "in-flight-coding": "Lanjut menulis kode di dalam pesawat.",
  "WhatsApp_Image_2026-12-03_at_23.02.25": "Mengonfigurasi kuesioner pengumpulan data aplikasi, ditemani catatan rancangan.",
  "1767470404965": "Menunjukkan cara memakai aplikasi kepada tim lapangan.",
  "IMG_20250813_085717": "Ngopi bersama petani saat kunjungan lapangan.",
  "IMG-20250812-WA0007": "Membuka sesi pelatihan bersama tim lapangan.",
  "bali-remote-work": "Bekerja secara remote dari Bali.",
  "WhatsApp_Image_2026-12-03_at_23.02.24": "Bekerja di kantor mitra di Malang.",
  "1767469955052": "Di Carbon Digital Conference Indonesia 2023, Bali.",
  "IMG_0835": "Foto bersama di depan mural TREEO.",
  "DSC02001": "Makan malam bersama rekan tim.",
  "IMG-20250429-WA0007": "Memeriksa data pohon di aplikasi bersama.",
  "IMG-20250429-WA0008": "Melihat pohon muda bersama mitra.",
  "IMG-20250429-WA0005": "Melatih tim lapangan dan menunjukkan cara kerja aplikasi TREEO.",
  "DSC03948": "Memandang perbukitan di tengah kabut.",
  "DSC03958": "Peta zona go/no-go di aplikasi, di samping foto pohon.",
  "DSC04045": "Mencoba aplikasi bersama tim lapangan.",
  "DSC04067": "Istirahat di jalur bersama tim lapangan.",
  "IMG-20250206-WA0010": "Mempresentasikan solusi TREEO dalam rapat hybrid.",
  "PXL_20240517_043744399": "Kelapa muda bersama tim setempat.",
};

/** Town or regency and its province or country, for each place in content/places.ts. */
const PLACE_NAMES: PlaceNames = {
  denpasar: { name: "Denpasar", region: "Bali" },
  kintamani: { name: "Kintamani", region: "Bali" },
  bali: { name: "Bali", region: "Indonesia" },
  "bandar-lampung": { name: "Bandar Lampung", region: "Lampung" },
  sekincau: { name: "Sekincau", region: "Lampung" },
  "batu-brak": { name: "Batu Brak", region: "Lampung" },
  yogyakarta: { name: "Yogyakarta", region: "DI Yogyakarta" },
  jakarta: { name: "Jakarta", region: "Indonesia" },
  "samboja-lestari": { name: "Samboja Lestari", region: "Kalimantan Timur" },
  cimaung: { name: "Cimaung", region: "Jawa Barat" },
  flores: { name: "Flores", region: "Nusa Tenggara Timur" },
  solok: { name: "Solok", region: "Sumatera Barat" },
  "palangka-raya": { name: "Palangka Raya", region: "Kalimantan Tengah" },
  "gunung-mas": { name: "Gunung Mas", region: "Kalimantan Tengah" },
  malahoi: { name: "Malahoi", region: "Kalimantan Tengah" },
  sampit: { name: "Sampit", region: "Kalimantan Tengah" },
  balikpapan: { name: "Balikpapan", region: "Kalimantan Timur" },
  maumere: { name: "Maumere", region: "Nusa Tenggara Timur" },
  ojang: { name: "Desa Ojang", region: "Flores, Nusa Tenggara Timur" },
  changi: { name: "Changi", region: "Singapura" },
  medan: { name: "Medan", region: "Sumatera Utara" },
  malang: { name: "Malang", region: "Jawa Timur" },
  morowali: { name: "Morowali", region: "Sulawesi Tengah" },
  manado: { name: "Manado", region: "Sulawesi Utara" },
  makassar: { name: "Makassar", region: "Sulawesi Selatan" },
  bengaluru: { name: "Bengaluru", region: "India" },
};

const STRENGTH_LABELS: Record<StrengthKey, string> = {
  communication: "Komunikasi & Hubungan Pemangku Kepentingan",
  fieldops: "Kunjungan Lapangan & Operasional di Lokasi",
  datamonitoring: "Pemantauan, Kualitas & Pelaporan Data",
  training: "Pelatihan & Dokumentasi Pengguna",
  uiux: "UI/UX & Desain Produk",
  opsmgmt: "Operasional & Manajemen Proses",
};

const exps = experience([
  {
    role: "Technology & Customer Success Manager",
    company: "TREEO Indonesia",
    period: "Mei 2026 – Sekarang",
    body: [
      highlight(
        "Memimpin fungsi Technology dan Customer Success TREEO secara menyeluruh di berbagai proyek di Indonesia — sebagai pemimpin tim sekaligus developer: menentukan prioritas produk, membangun aplikasi dMRV, platform web, dan alat digital di balik alur kerja lapangan, serta menganalisis data lapangan dan platform untuk mendukung keputusan berbasis data. Di sisi customer success, saya menjadi andalan mitra untuk troubleshooting dan dukungan teknis, didukung pelatihan langsung dan dokumentasi.",
        "Memimpin fungsi Technology dan Customer Success TREEO secara menyeluruh",
      ),
    ],
  },
  {
    role: "Operations & Customer Success Manager",
    company: "TREEO",
    period: "Mei 2024 – Mei 2026",
    body: [
      highlight(
        "Menjalankan operasional harian di lima Mitra Penanaman Pohon yang tersebar di lima wilayah Indonesia (NTT, Belitung, Jawa Tengah, Jawa Barat, dan Sulawesi Tenggara) — merencanakan dan memantau program penanaman, menjadi narahubung utama bagi setiap mitra, serta menjaga kualitas data dan pelaporan — sekaligus bertanggung jawab atas customer success di lapangan: menilai pengalaman pengguna TREEO, memantau aktivitas sistem harian, dan menyempurnakan UI/UX aplikasi.",
        "lima Mitra Penanaman Pohon",
      ),
    ],
  },
  {
    role: "Customer Success Engineer",
    company: "TREEO",
    period: "Mei 2023 – Mei 2024",
    body: [
      "Menilai dan mengevaluasi pengalaman pengguna TREEO di lapangan.",
      "Memantau aktivitas sistem harian pada platform cloud.",
      "Berkontribusi dalam penyempurnaan dan pengembangan UI/UX aplikasi.",
      highlight("Memberikan dukungan teknis dan pelatihan secara langsung kepada pengguna.", "dukungan teknis dan pelatihan secara langsung"),
    ],
  },
  {
    role: "Software Engineer",
    company: "Konsultan Lepas",
    period: "Okt 2022 – Apr 2023",
    body: [
      highlight(
        "Membangun dan merilis aplikasi Android dengan Kotlin dan Java untuk tiga klien, mulai dari wireframe dan mockup high-fidelity hingga produk dirilis. Bekerja erat dengan pemangku kepentingan untuk menerjemahkan kebutuhan bisnis menjadi antarmuka yang jelas dan mudah digunakan, termasuk kuesioner pengumpulan data yang dapat dikonfigurasi untuk tim lapangan. Mengerjakan proyek secara remote dan menjaganya tetap sesuai jadwal, bahkan saat sedang bepergian.",
        "aplikasi Android dengan Kotlin dan Java",
      ),
    ],
  },
  {
    role: "HPPS Project Coordinator Assistant",
    company: "Fairventures Worldwide",
    period: "Feb 2022 – Mar 2023",
    body: [
      highlight(
        "Menyiapkan alur data dan materi keselamatan kerja, mengelola proses pengumpulan dan pengolahan data, serta memastikan prosedur keselamatan yang baru diterapkan secara konsisten oleh seluruh anggota tim.",
        "prosedur keselamatan yang baru",
      ),
    ],
  },
  {
    role: "General Affairs Officer",
    company: "Fairventures Worldwide",
    period: "Okt 2019 – Feb 2022",
    body: [
      highlight(
        "Mengelola seluruh operasional kantor, meliputi administrasi kontrak, serah terima aset, koordinasi tim keamanan dan pengemudi, pemeliharaan armada kendaraan operasional, serta inventarisasi seluruh aset perusahaan.",
        "seluruh operasional kantor",
      ),
    ],
  },
  {
    role: "Demonstration Officer",
    company: "Quick Tractor",
    period: "Jul 2019 – Sep 2019",
    body: [
      highlight(
        "Mengelola komunikasi B2B secara menyeluruh serta melakukan demonstrasi produk Quick Tractor untuk perkebunan kelapa sawit di Sumatra, Sulawesi, dan Kalimantan.",
        "produk Quick Tractor",
      ),
    ],
  },
  {
    role: "Peserta Magang",
    company: "Badan Pusat Statistik (BPS)",
    period: "Jul 2018 – Des 2018",
    body: [
      highlight(
        "Menginput dan memeriksa data dari dokumen survei BPS Kotawaringin Timur secara teliti, lalu mengolahnya menjadi visualisasi data berupa grafik dan tabel untuk mendukung penyajian informasi statistik yang akurat dan mudah dipahami.",
        "visualisasi data berupa grafik dan tabel",
      ),
    ],
  },
], PHOTO_CAPTIONS, PLACE_NAMES, STRENGTH_LABELS);

export const id: SiteContent = {
  lang: "id",
  meta: {
    title: "Mardiansyah Gunting — Technology & Customer Success Manager",
    description:
      "Produk dan teknologi untuk carbon MRV di TREEO Indonesia — menjaga data pohon dan karbon tetap dapat dipercaya dari lapangan hingga laporan, serta membangun aplikasi, platform web, dan otomasi di baliknya.",
  },
  name: "Mardiansyah Gunting",
  role: "Technology & Customer Success Manager · Memimpin produk, mitra & operasi lapangan",
  status: { label: "Hubungi saya", note: "Kirim email ke saya" },
  hero: [
    "Saya membantu proyek kehutanan dan karbon mendapatkan data pohon yang bisa dipercaya: melatih tim lapangan, mendampingi mitra, dan membangun ",
    { text: "aplikasi", href: "#projects" },
    " yang membawa setiap pengukuran dari lapangan hingga laporan. Kini di ",
    { text: "TREEO Indonesia", href: "https://treeo.id/" },
    ".",
  ],
  now: {
    lead: "Saat ini saya menjabat sebagai Technology & Customer Success Manager di",
    company: "TREEO Indonesia",
    rest: "Saya ikut menentukan prioritas produk melalui backlog refinement dan sprint planning, menulis kode untuk aplikasi dMRV dan platform web, mengunjungi mitra di lapangan, serta menjaga data pohon dan karbon cukup andal untuk mendukung keputusan berbasis data.",
    about: [
      "Saya bergabung dengan keluarga Fairventures sejak Oktober 2019, awalnya di Fairventures Worldwide mengelola operasional kantor, lalu mengoordinasikan data dan keselamatan kerja di lapangan. Pada 2023 saya pindah ke TREEO, dimulai dari sisi data: membersihkan data plot, menyiapkan perangkat GPS, dan melatih tim lapangan. Peran itu berkembang ke customer success dan validasi data, lalu ke delivery proyek karbon untuk klien, dan sejak 2026 ke produk dan kode. Bidangnya tidak pernah berubah — data pohon dan karbon yang tetap benar saat diperiksa — begitu pula tujuannya: menghasilkan sesuatu yang terukur, bermanfaat, dan berkelanjutan.",
      "Pengalaman bekerja bersama startup, LSM internasional, dan lembaga pemerintah telah mengajarkan saya untuk cepat beradaptasi dan berkomunikasi lintas budaya — sekaligus meyakinkan saya bahwa hasil terbaik lahir dari perpaduan antara pemahaman mendalam di bidangnya dan teknologi yang tepat. Saya selalu senang berdiskusi tentang ide dan kolaborasi baru.",
    ],
  },
  organizations: organizations({
    "treeo-indonesia": { name: "TREEO Indonesia", note: "2026 – sekarang" },
    "fairventures-digital": { name: "TREEO", note: "TREEO · 2023 – 2026" },
    "fairventures-worldwide": { name: "Fairventures Worldwide gGmbH", note: "2019 – 2023" },
    "karya-hidup-sentosa": { name: "CV Karya Hidup Sentosa", note: "Quick · 2019" },
    bps: { name: "Badan Pusat Statistik", note: "BPS · 2018" },
  }),
  productsLine: [
    "Saya membangun produk di tempat kerja dan proyek pribadi — beberapa proyek pribadi dapat dilihat secara terbuka di ",
    { text: "GitHub", href: MORE_PROJECTS },
    ".",
  ],
  projects: projects(
    {
      "akar-dmrv": {
        title: "AKAR dMRV",
        kind: "Aplikasi seluler · Flutter",
        brief: { problem: "Tim lapangan perlu mencatat plot dan pohon dengan andal, bahkan tanpa sinyal.", role: "Ikut menyusun backlog dan menulis sebagian kode Flutter: routing, database lokal, dashboard, pemetaan GPS walk, dan peta plot EUDR.", result: "Data lapangan yang menjadi dasar kuat bagi laporan karbon." },
        summary:
          "Aplikasi TREEO Indonesia untuk digital Measurement, Reporting & Verification (dMRV): tim lapangan mencatat plot dan pohon, lalu datanya menjadi dasar yang kuat bagi laporan karbon. Saya membangun aplikasi ini bersama tim: ikut menyusun backlog dan menulis sebagian kode Flutter-nya.",
        body: [
          "Bagian yang saya kerjakan: routing aplikasi, database lokal, dashboard, detail plot karbon, pemetaan lahan dengan GPS walk, dan peta plot untuk EUDR.",
          "Kode sumbernya bersifat rahasia dan milik TREEO Indonesia. Tampilan di sini mengikuti aplikasi aslinya; peta, dasbor, dan profil diisi data contoh sehingga tidak ada petak atau data pribadi yang sebenarnya.",
        ],
        captions: ["Beranda: proyek aktif, tugas saya, dan modul-modul, dari EUDR Readiness hingga Tree Monitoring.", "Peta dengan citra satelit: petak, pencarian petak atau produsen, dan akurasi GPS.", "Dasbor yang dihitung langsung di HP tanpa perlu sinyal: data yang masih di HP, yang sudah terkirim, dan catatan per hari.", "Profil: ganti bahasa, kirim data yang menunggu, dan cek versi aplikasi."],
      },
      "akar-eudr": {
        title: "AKAR untuk EUDR",
        kind: "Aplikasi web · Next.js",
        brief: { problem: "Rantai pasok yang menjual ke Uni Eropa harus membuktikan petaknya bebas deforestasi setelah 31 Des 2020.", role: "Membantu tim membangun aplikasi web ini dengan Next.js.", result: "Lima langkah terpandu dari petak hingga due diligence statement, dengan cek geometri dan citra satelit otomatis." },
        summary:
          "Aplikasi web AKAR milik TREEO Indonesia untuk EU Deforestation Regulation (EUDR), dapat diakses di treeo.id/app. Aplikasi ini memandu satu basis pasokan melalui lima langkah — setup, petak, legalitas, risiko, dan due diligence statement (DDS) — dengan otomasi geospasial yang memeriksa geometri setiap petak dan menyaringnya terhadap batas 31 Des 2020 di citra satelit. Saya ikut membantu mengembangkannya bersama tim, dengan Next.js.",
        body: ["Kode sumbernya bersifat rahasia dan milik TREEO Indonesia. Tangkapan layar diambil dari aplikasi aslinya; basis pasokan, petak, produsen, dan konsinyasi diisi data contoh sehingga tidak ada nama atau lokasi yang sebenarnya."],
        captions: ["Ringkasan: setiap basis pasokan bergerak dari petak, ke kasus, hingga due diligence.", "Petak dan penyaringan: unggah, cek geometri, dan status 31 Des 2020 tiap petak di peta satelit.", "Legalitas: satu berkas per produsen — hak atas tanah, STDB, Kawasan Hutan, dan FPIC.", "Risiko & mitigasi: penilaian Pasal 10 untuk konsinyasi dan pemasok.", "Ekspor DDS: konsinyasi dan due diligence statement."],
      },
      "workflow-automation": {
        title: "Otomatisasi Alur Kerja",
        kind: "Internal · Python",
        brief: { problem: "Membersihkan dan memformat ulang file data mentah secara manual menyita waktu tim.", role: "Membangun skrip Python yang mengekstrak, memvalidasi, dan memformat ulang file secara terjadwal.", result: "Pekerjaan data harian berjalan andal tanpa dirapikan manual." },
        summary:
          "Membangun otomasi internal untuk menyederhanakan alur kerja data (ETL: Extraction, Transformation, Loading) dan pembaruan format data. Meningkatkan efisiensi operasional harian tim melalui pengelolaan data mentah yang andal dan aman.",
        captions: ["Data mentah masuk, laporan rapi keluar — diekstrak, ditransformasi, dan dimuat secara terjadwal.", "Cara kerja otomatisasi"],
      },
      "treeo-website": {
        title: "Website TREEO Indonesia",
        kind: "Website · Next.js",
        brief: { problem: "Website perusahaan harus cepat dan nyaman dibaca di HP.", role: "Membangun blok konten CMS beserta renderer-nya, animasi web, dan footer (Next.js, Wagtail CMS).", result: "Animasi lebih mulus dan tata letak seluler yang responsif." },
        summary:
          "Membangun dan berkontribusi dalam pengembangan website TREEO Indonesia, mengoptimalkan animasi serta merancang tata letak seluler yang responsif untuk meningkatkan performa dan pengalaman pengguna di perangkat seluler.",
        body: [
          "Pembangunan ulang tahun 2026 memakai Next.js dengan Wagtail CMS: saya mengerjakan blok konten CMS beserta renderer-nya, animasi web, dan footer.",
          ["Juga membantu mengembangkan ", { text: "AKAR untuk EUDR", project: "akar-eudr" }, " (treeo.id/app)."],
        ],
        captions: ["Beranda di tablet, dengan animasi ilustrasi yang bergerak saat di-scroll.", "Solusi berbasis alam: reforestasi, agroforestri, pertanian regeneratif, dan biochar.", "TREEO dMRV, salah satu bagian yang dilalui pengunjung saat menggulir halaman."],
      },
      "sam": {
        title: "SAM — Simplified Agroforestry Model",
        kind: "Aplikasi desktop · Rust",
        summary:
          "SAM adalah aplikasi desktop yang membantu mahasiswa memahami agroforestri secara langsung. Dalam satu sesi kelas, mereka bisa membandingkan kelapa sawit, kopi Liberika, dan reforestasi di lahan 1 ha selama 30 tahun, lalu melihat bagaimana pilihan spesies, lokasi, dan pengelolaan memengaruhi pendapatan, tenaga kerja, biaya, dan karbon. Aplikasi ini dikembangkan untuk Van Hall Larenstein University of Applied Sciences (VHL) di Belanda.",
        body: [
          "Aplikasi ini dibangun dengan Rust dan Tauri, sehingga ringan, cepat, dan berjalan mulus di macOS, Windows, maupun Linux. Cukup dipasang sekali, lalu langsung siap digunakan tanpa perlu mendaftar dan tanpa koneksi internet, sehingga mudah dipakai di ruang kelas mana pun. Hasilnya tersaji dalam 11 grafik KPI yang mudah dibaca, hingga tiga skenario bisa dibandingkan berdampingan, dan semuanya dapat diekspor ke CSV atau PNG.",
          ["Saya mengembangkan aplikasi ini dengan dukungan ", { text: "Hery Hanipan", href: HERY_HANIPAN }, ", forest scientist yang menangani kalibrasi data dan landasan ilmiah modelnya."],
          "SAM merupakan proyek internal TREEO Indonesia, sehingga kode sumbernya tidak dipublikasikan. Tampilan di sini diambil dari versi yang sedang dikembangkan.",
        ],
        captions: ["Atur pengelolaan: spesies dan slider untuk kerapatan tanam, pupuk, dan harga, dengan grafik KPI yang langsung diperbarui.", "Lihat KPI: tahun balik modal, saldo kumulatif, tenaga kerja, stok karbon, dan 11 grafik.", "Bandingkan hingga tiga skenario terhadap baseline."],
      },
      "clino-converter": {
        title: "Clino-Converter",
        kind: "Aplikasi Android",
        brief: { problem: "Relawan perlu mengukur tinggi pohon tanpa memanjat.", role: "Membangun aplikasi Android dwibahasa (ID/EN).", result: "Tinggi pohon dari satu jarak dan dua sudut, bahkan di HP dengan RAM kecil." },
        summary:
          "Aplikasi Android ringan untuk mengukur tinggi pohon dengan metode klinometer dua sudut: masukkan jarak ke pohon dan dua sudut bidik, lalu aplikasi menghitung tingginya — tanpa perlu memanjat. Dibuat untuk relawan lingkungan TREEO Indonesia, dwibahasa (ID/EN), dan tetap ringan di ponsel dengan RAM kecil.",
        captions: ["Metode klinometer dua sudut: satu jarak, dua sudut bidik.", "Masukkan angkanya di lapangan, aplikasi langsung menghitung tingginya."],
      },
      "minimal-launcher": {
        title: "Minimal Launcher",
        kind: "Aplikasi Android · Java",
        summary:
          "Saya membuat ini karena sadar sering membuka HP tanpa niat, lalu baru menutupnya sejam kemudian. Minimal Launcher mengganti layar utama Android dengan halaman hitam yang tenang: jam, tanggal, kalender minggu ini, beberapa aplikasi pilihan, dan tidak ada yang bisa di-scroll. Screen time langsung tampil di Home, per hari atau per minggu, jadi saya tahu seberapa lama sudah memakai HP sebelum membuka apa pun.",
        body: [
          "Aplikasi yang dipakai satu jam atau lebih per hari ditandai Heavy, dua jam atau lebih Addictive, sehingga aplikasi yang bikin kecanduan langsung terlihat. Aplikasi lain cukup digeser ke atas: keyboard langsung terbuka, dan beberapa huruf sudah cukup untuk membuka aplikasi, jadi tidak mudah terjebak menjelajahi deretan ikon. Berjalan di HP dan tablet.",
          "Ditulis dengan Java murni di Android SDK dan dibangun tanpa Gradle, sekitar 40 KB. Tanpa iklan, tanpa pelacakan, dan tanpa izin internet: screen time dibaca dari catatan pemakaian bawaan Android, sumber yang sama dengan Digital Wellbeing, dan datanya tidak pernah keluar dari HP. Kode sumbernya terbuka di GitHub.",
        ],
        captions: ["Home: jam, kalender minggu ini, screen time per hari atau per minggu, dan beberapa aplikasi.", "Menu tekan lama, pengaturan, dan daftar aplikasi dengan keyboard yang langsung terbuka.", "Di tablet: kalender sebulan penuh di samping screen time dan aplikasi pilihan."],
      },
      "ops-toolkit": {
        title: "Alat Otomatisasi Kantor",
        kind: "Alat Python",
        brief: { problem: "Pekerjaan administrasi kecil diam-diam menyita waktu kerja.", role: "Menulis lima alat Python: cadangan dokumen, penggabungan folder yang aman, kunci PDF, tautan TREEO Cloud, dan broadcast WhatsApp.", result: "Pekerjaan berulang selesai dengan satu perintah." },
        summary:
          "Kumpulan alat Python kecil untuk pekerjaan administrasi yang diam-diam menyita waktu: mencadangkan hanya dokumen yang penting, menggabungkan folder tanpa menimpa file, mengunci PDF dengan kata sandi, membuat tautan TREEO Cloud dari ID plot, dan mengirim satu pesan ke banyak kontak sekaligus.",
        body: [
          "folder-compress — mengarsipkan hanya jenis file yang dipilih (zip, tar.xz, atau 7z).",
          "folder-mover — menggabungkan folder dengan aman, tidak pernah menimpa file, lalu membersihkan folder yang kosong.",
          "PDF-password — membuat salinan PDF yang terkunci kata sandi.",
          "merge-link — menambahkan tautan TREEO Cloud untuk setiap ID plot dalam file CSV.",
          "wa-broadcast — mengirim satu pesan WhatsApp ke daftar kontak.",
        ],
        captions: ["Lima alat kecil, satu untuk setiap pekerjaan rutin.", "Cukup dijalankan sekali dari terminal; bagian yang berulang sudah beres."],
      },
      "audio-transkript": {
        title: "Audio Transkript",
        kind: "Alat Python",
        summary:
          "Alat Python yang mengubah rekaman audio panjang, seperti wawancara dan rapat, menjadi transkrip Word yang siap disunting. Dibuat untuk memangkas waktu mengetik ulang secara manual; mendukung bahasa Indonesia secara bawaan dan bahasa lainnya.",
        captions: ["Audio masuk, dipecah per 45 detik, dikenali melalui speech recognition, lalu menjadi dokumen Word.", "Dijalankan melalui Jupyter Notebook."],
      },
      "cad-converter": {
        title: "Konverter CAD",
        kind: "Alat Python",
        summary:
          "Membangun utilitas Python berbasis GDAL dan GeoPandas untuk mengonversi format CAD (DWG/DXF) ke format GIS (Esri Shapefile/GeoJSON). Memfasilitasi integrasi API serta menyiapkan struktur data spasial untuk kebutuhan analisis GIS.",
        captions: ["DWG/DXF masuk, Esri Shapefile atau GeoJSON keluar.", "Layer hasil konversi, siap untuk pemetaan dan analisis GIS."],
      },
      "practice-test": {
        title: "Latihan Ujian",
        kind: "Aplikasi web · Astro",
        summary:
          "Saya membuat ini saat ujian kuliah sudah dekat dan waktu belajar sangat mepet. Membaca ulang slide terasa produktif tapi tidak menempel, jadi saya belajar dengan cara yang terbukti lewat riset pembelajaran: menjawab soal, langsung mendapat umpan balik, lalu mengulang soal yang salah.",
        body: [
          "Metodenya berdiri di atas empat temuan riset. Retrieval practice: mengingat kembali jawaban memperkuat memori lebih baik daripada membaca ulang (Roediger & Karpicke, 2006). Umpan balik langsung beserta penjelasannya membetulkan kesalahan sebelum terlanjur melekat dan membantu konsep terbawa ke soal baru (Butler, Godbole & Marsh, 2013). Interleaving: soal diacak lintas sesi, sehingga saya harus mengenali konsep mana yang berlaku, bukan sekadar mengikuti urutan slide (Rohrer & Taylor, 2007). Relearning: soal yang salah muncul lagi sampai bisa saya jawab dengan benar. Latihan soal adalah salah satu dari dua teknik belajar yang dinilai paling efektif oleh Dunlosky dkk. (2013).",
          "Yang saya lakukan hanya mengumpulkan materi kuliah: slide, modul, dan soal tugas tutorial. Materi itu dikompilasi menjadi satu file per mata kuliah, berisi ringkasan per sesi, poin penting, rumus, dan 100 soal, lalu situs otomatis membangun halaman materi dan kuisnya dari file tersebut. Tidak ada halaman yang ditulis manual.",
          "Soal yang pernah salah bisa diulang secara khusus, dan skor terakhir tiap mata kuliah tersimpan di browser.",
          "Setiap mata kuliah cukup satu file JSON yang dicek oleh skrip validasi sebelum build; workflow GitHub Actions memvalidasi, membangun, dan men-deploy situs ke GitHub Pages. Dirancang untuk layar HP terlebih dahulu.",
        ],
        captions: ["Jawaban salah langsung menampilkan jawaban yang benar, lengkap dengan hint dan logikanya.", "Ringkasan materi kuliah per sesi.", "Empat mata kuliah, masing-masing 8 sesi dan 100 soal."],
      },
    },
    { github: "Lihat di GitHub", website: "Kunjungi website" },
  ),
  moreProjectsHref: MORE_PROJECTS,
  skills: skills(
    ["Produk & Carbon MRV", "Rekayasa Perangkat Lunak", "Customer Success & Hubungan Klien", "Operasional & Manajemen Proyek", "Lapangan, Riset & Data", "Logistik & Urusan Umum"],
    { title: "Bahasa", items: ["Inggris (Profesional)", "Indonesia (Bahasa Ibu)", "Mandarin (Pemula)"] },
    {
      title: "Penerapan Keahlian di Seluruh Peran Saya",
      labels: STRENGTH_LABELS,
      of: (n, total) => `${n} dari ${total} peran`,
    },
  ),
  experience: exps,
  caseStudy: {
    title: "Dari pohon di lapangan sampai laporan yang bisa dipercaya",
    lead: "Di TREEO Indonesia, data di balik setiap laporan berawal dari seseorang yang berdiri di samping pohon. Pekerjaan saya punya dua sisi: memimpin orang dan mitra di sepanjang jalur itu, dan membangun perangkat lunak yang membawa data dari lapangan, ke platform, hingga menjadi laporan.",
    steps: [
      {
        title: "Di lapangan",
        body: ["Saya mengelola hubungan dengan mitra di lokasi: melatih tim mereka menggunakan ", { text: "aplikasi TREEO", href: "https://play.google.com/store/apps/details?id=org.treeo.treeo&pcampaignid=web_share" }, " dan melihat langsung di mana pekerjaan tersendat — GPS yang lama mengunci lokasi, plot yang perlu digabung, pengukuran yang tidak cocok. Temuan itu saya bawa ke tim TREEO untuk perbaikan aplikasinya. Selain itu, saya dan tim juga membangun ", { text: "AKAR dMRV", project: "akar-dmrv" }, ", aplikasi Flutter terpisah untuk tim lapangan. Bagian saya antara lain pemetaan lahan lewat GPS walk dan peta plot."],
        lead: "Manajemen mitra · Pelatihan lapangan · Umpan balik pengguna",
        build: "Flutter · Dart · GPS · Database lokal",
      },
      {
        title: "Di platform",
        body: ["Data dari lima Tree Planting Partner mengalir ke platform, dan saya bertanggung jawab atas kualitasnya sebelum masuk ke laporan: lebih dari 50 sesi validasi data sejak 2024, ditambah 23 sesi dengan lembaga persetujuan metodologi sejak September 2024. Untuk rantai pasok bebas deforestasi, saya ikut mengembangkan ", { text: "AKAR untuk EUDR", project: "akar-eudr" }, " dengan Next.js, dengan otomasi geospasial yang memeriksa geometri setiap petak dan menyaringnya terhadap batas 31 Des 2020."],
        lead: "Tata kelola data · Koordinasi pemangku kepentingan · Kepatuhan",
        build: "Next.js · Otomasi geospasial · EUDR",
      },
      {
        title: "Menjadi laporan",
        body: ["Saya menentukan prioritas produk melalui backlog refinement dan sprint planning, lalu mengubah pekerjaan berulang tim menjadi alat. Pembersihan data dipindahkan ke ", { text: "Otomatisasi Alur Kerja", project: "workflow-automation" }, ": skrip Python yang mengekstrak, memvalidasi, dan memformat ulang file mentah secara terjadwal. Pekerjaan kecil lainnya masuk ke ", { text: "Alat Otomatisasi Kantor", project: "ops-toolkit" }, ", misalnya mengubah ID plot menjadi tautan TREEO Cloud."],
        lead: "Backlog refinement · Sprint planning · Perbaikan proses",
        build: "Python · ETL · Penjadwalan",
      },
      {
        title: "Di luar layar",
        body: ["Memimpin tim yang banyak bekerja di depan layar berarti juga menjaga fokus. Saya sadar betapa mudahnya ponsel menghabiskan waktu di sela pekerjaan, jadi saya membuat ", { text: "Minimal Launcher", project: "minimal-launcher" }, ", layar utama Android berwarna hitam yang tenang tanpa feed atau badge: menampilkan jam, kalender, dan screen time hari atau minggu ini, sehingga pemakaian terlihat sebelum membuka apa pun, dan hanya menyisakan beberapa aplikasi penting di Home. Saya membuatnya untuk mengurangi kebiasaan bermain ponsel saya sendiri, dan membantu orang lain melakukan hal yang sama."],
        lead: "Manajemen waktu · Fokus · Kesejahteraan",
        build: "Java · Android SDK · UsageStatsManager",
      },
    ],
    outcome: "Hasilnya: [[teknologi yang bekerja untuk manusia, bukan sebaliknya]] — mitra mendapat dukungan langsung di lapangan, tim mendapat prioritas yang jelas dan data yang bisa diandalkan tanpa merapikan manual, dan perangkat lunak di baliknya dibangun bersama tim, berdasarkan apa yang kami dengar langsung dari lapangan.",
    glossary: [
      { term: "dMRV", text: "digital Measurement, Reporting & Verification: mengukur pohon dan karbon lewat aplikasi, agar hasilnya bisa dilaporkan dan diperiksa." },
      { term: "EUDR", text: "EU Deforestation Regulation: barang yang dijual di Uni Eropa tidak boleh berasal dari lahan yang dideforestasi setelah 31 Desember 2020." },
      { term: "ETL", text: "Extract, Transform, Load: mengambil data mentah, membersihkannya, lalu memuatnya ke tempat data itu dipakai." },
      { term: "DBH", text: "Diameter at Breast Height: diameter batang pohon yang diukur pada ketinggian 1,3 m, dasar untuk memperkirakan biomassa dan karbonnya." },
    ],
  },
  contactCta: { title: "Sedang mengerjakan hal serupa?", text: "Jika proyek Anda membutuhkan data lapangan yang bisa dipercaya, atau alat yang menghemat waktu tim, saya senang untuk berdiskusi." },
  artifacts: toArtifacts(exps),
  contact: CONTACT,
  social: SOCIAL,
  ui: {
    sections: {
      now: "Saat Ini",
      projects: "Proyek",
      skills: "Keahlian",
      experience: "Pengalaman",
      caseStudy: "Studi Kasus",
      blog: "Blog",
      map: "Lokasi",
      gallery: "Catatan Lapangan",
    },
    map: {
      hint: "Tempat foto-foto lapangan diambil. Klik pin untuk melihat fotonya; geser, cubit, atau pakai + dan − untuk menjelajah.",
      label: "Peta lokasi pengambilan foto",
      photo: "{n} foto",
      photos: "{n} foto",
      equator: "Khatulistiwa",
      zoomIn: "Perbesar",
      zoomOut: "Perkecil",
      reset: "Tampilkan semua lokasi",
      viewLarger: "Lihat lebih besar",
      countries: { indonesia: "Indonesia", india: "India" },
    },
    caseStudyLabels: { lead: "Memimpin", build: "Membangun" },
    readMore: "Selengkapnya",
    visitSite: "Kunjungi website",
    opensNewTab: "terbuka di tab baru",
    swipeHint: { projects: "Geser untuk melihat proyek lainnya", experience: "Geser untuk melihat pengalaman lainnya", blog: "Geser untuk melihat tulisan lainnya" },
    galleryHint: "Gulir untuk menjelajah · Pilih untuk melihat lebih dekat",
    close: "Tutup",
    previous: "Sebelumnya",
    next: "Berikutnya",
    downloadCv: "Unduh CV",
    backToTop: "Kembali ke atas",
    sendMessage: "Kirim pesan",
    emailLabel: "Email",
    rights: "Hak cipta dilindungi undang-undang.",
    language: "Bahasa",
    moreProjects: "Ingin melihat lebih banyak? Lihat semua proyek saya di GitHub",
    projectGroups: { work: "Pekerjaan profesional", personal: "Proyek pribadi" },
    briefLabels: { problem: "Masalah", role: "Peran saya", result: "Hasil" },
    glossaryTitle: "Istilah dalam bahasa sederhana",
    cta: { caseStudy: "Lihat studi kasus", email: "Kirim email" },
    form: {
      title: "Kirim pesan",
      name: "Nama",
      email: "Email",
      message: "Pesan",
      send: "Kirim Pesan",
      incomplete: "Mohon lengkapi semua kolom.",
      sending: "Mengirim…",
      sent: "Pesan berhasil terkirim — terima kasih!",
      error: "Pesan gagal terkirim. Silakan coba lagi atau hubungi saya langsung melalui email.",
    },
  },
};
