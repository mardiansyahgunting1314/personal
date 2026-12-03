import { contact, experience, highlight, MORE_PROJECTS, organizations, projects, skills, SOCIAL, toArtifacts, type PlaceNames } from "./shared";
import type { Site } from "./types";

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
  "1767450272259": "Promosi produk di pusat perbelanjaan.",
  "1767450462000": "Di stan pameran Quick.",
  "1767449744249": "Serah terima perlengkapan di bengkel.",
  "1767449865596": "Serah terima motor operasional beserta dokumennya.",
  "1767448633670": "Lengkap dengan perlengkapan keselamatan di tempat penimbunan kayu.",
  "1767449049378": "Mengolah data langsung di lapangan.",
  "1767449198151": "Mengukur diameter pohon (DBH) dengan pita ukur.",
  "1767449413255": "Memilah bibit ke dalam keranjang.",
  "1767450018751": "Briefing tim di basecamp lapangan.",
  "1767450619913": "Bersama tim BPS dan rekan-rekan magang.",
  "1767470916699": "Meja kerja saya saat membangun aplikasi Android.",
  "1767470404965": "Menunjukkan cara memakai aplikasi kepada tim lapangan.",
  "IMG_20250813_085717": "Ngopi bersama petani saat kunjungan lapangan.",
  "IMG-20250812-WA0007": "Membuka sesi pelatihan bersama tim lapangan.",
  "1767469955052": "Di Carbon Digital Conference Indonesia 2023, Bali.",
  "IMG_0835": "Foto bersama di depan mural TREEO.",
  "DSC02001": "Makan malam bersama rekan tim.",
  "IMG-20250429-WA0007": "Memeriksa data pohon di aplikasi bersama.",
  "IMG-20250429-WA0008": "Melihat pohon muda bersama mitra.",
  "IMG-20250429-WA0005": "Memasang label TREEO di pohon.",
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
  yogyakarta: { name: "Yogyakarta", region: "DI Yogyakarta" },
  jakarta: { name: "Jakarta", region: "Indonesia" },
  "samboja-lestari": { name: "Samboja Lestari", region: "Kalimantan Timur" },
  cimaung: { name: "Cimaung", region: "Jawa Barat" },
  flores: { name: "Flores", region: "Nusa Tenggara Timur" },
  solok: { name: "Solok", region: "Sumatera Barat" },
  "palangka-raya": { name: "Palangka Raya", region: "Kalimantan Tengah" },
  "gunung-mas": { name: "Gunung Mas", region: "Kalimantan Tengah" },
  sampit: { name: "Sampit", region: "Kalimantan Tengah" },
  balikpapan: { name: "Balikpapan", region: "Kalimantan Timur" },
  maumere: { name: "Maumere", region: "Nusa Tenggara Timur" },
  bengaluru: { name: "Bengaluru", region: "India" },
};

const exps = experience([
  {
    role: "Technology & Customer Success Manager",
    company: "TREEO Indonesia",
    period: "Mei 2026 – Sekarang",
    body: [
      highlight(
        "Mengelola fungsi Technology dan Customer Success TREEO secara menyeluruh di lima lokasi proyek di Indonesia — bekerja dekat dengan mitra di lapangan untuk memahami kebutuhan mereka, menganalisis data lapangan dan platform untuk mendukung keputusan berbasis data, mengembangkan solusi digital yang praktis untuk memperlancar alur kerja, serta membekali mitra dengan pelatihan dan dokumentasi yang aplikatif.",
        "Mengelola fungsi Technology dan Customer Success TREEO secara menyeluruh",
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
    role: "Mobile Developer",
    company: "Konsultan Lepas",
    period: "Okt 2022 – Apr 2023",
    body: [
      highlight(
        "Merancang dan merilis aplikasi Android dengan Kotlin dan Java di Android Studio. Membuat wireframe dan mockup high-fidelity untuk platform seluler dan web, serta berkolaborasi erat dengan pemangku kepentingan untuk menerjemahkan kebutuhan bisnis menjadi antarmuka yang intuitif.",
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
        "Merancang sampul publikasi sensus tahunan serta membuat aset visual seperti poster dan grafis vektor untuk mendukung kegiatan peluncurannya.",
        "sampul publikasi sensus tahunan",
      ),
    ],
  },
], PHOTO_CAPTIONS, PLACE_NAMES);

export const id: Site = {
  lang: "id",
  meta: {
    title: "Mardiansyah Gunting — Membangun solusi yang membuat operasional berjalan lebih lancar",
    description:
      "Membangun solusi yang membuat operasional berjalan lebih lancar di bidang manajemen proyek, otomatisasi data, dan operasional — menjembatani tim serta menghilangkan pekerjaan yang berulang.",
  },
  name: "Mardiansyah Gunting",
  role: "Technology & Customer Success Manager · Operasional & Otomasi",
  status: { label: "Hubungi saya", note: "Klik untuk menyalin email saya" },
  hero: [
    "Saya bekerja di titik temu antara operasional, teknologi, dan strategi — menjembatani tim, membangun ",
    { text: "alat yang mereka butuhkan", href: "#projects" },
    ", serta menyingkirkan pekerjaan berulang yang diam-diam memperlambat laju bisnis. Saat ini, saya melakukannya di ",
    { text: "TREEO Indonesia", href: "https://treeo.id/" },
    ".",
  ],
  now: {
    lead: "Saat ini saya menjabat sebagai Technology & Customer Success Manager di",
    company: "TREEO Indonesia",
    rest: "Saya mengunjungi mitra di lapangan, menganalisis data operasional untuk mendukung keputusan berbasis data, mengembangkan solusi digital yang praktis untuk memperlancar alur kerja, serta menyiapkan pelatihan dan dokumentasi yang menjadi pegangan para mitra.",
    about: [
      "Saya membangun aplikasi yang membantu orang menyelesaikan pekerjaannya dengan lebih mudah — mengotomatiskan permintaan data menggunakan bahasa pemrograman yang paling sesuai dengan konteks setiap proyek, membantu tim menyederhanakan alur kerja di balik pengumpulan data, serta mengubah proses manual yang berulang menjadi alat yang andal. Baik saat mengoordinasikan program penanaman pohon di berbagai wilayah Indonesia maupun saat merilis aplikasi Android, tujuan saya tetap sama: menghasilkan sesuatu yang terukur, bermanfaat, dan berkelanjutan.",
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
    "Di luar pekerjaan sehari-hari, saya juga mengembangkan proyek pribadi — beberapa di antaranya dapat dilihat secara terbuka di ",
    { text: "GitHub", href: MORE_PROJECTS },
    ".",
  ],
  projects: projects(
    {
      "workflow-automation": {
        title: "Otomatisasi Alur Kerja",
        kind: "Internal · Python",
        summary:
          "Membangun otomasi internal untuk menyederhanakan alur kerja data (ETL: Extraction, Transformation, Loading) dan pembaruan format data. Meningkatkan efisiensi operasional harian tim melalui pengelolaan data mentah yang andal dan aman.",
        captions: ["Data mentah masuk, laporan rapi keluar — diekstrak, ditransformasi, dan dimuat secara terjadwal.", "Cara kerja otomatisasi"],
      },
      "treeo-website": {
        title: "Website TREEO Indonesia",
        kind: "Website",
        summary:
          "Berkontribusi dalam pengembangan website TREEO Indonesia dengan mengoptimalkan animasi dan merancang tata letak seluler yang responsif untuk meningkatkan performa serta pengalaman pengguna di perangkat seluler.",
        captions: ["Animasi yang lebih halus dan teroptimasi.", "Tata letak responsif yang dirancang untuk ponsel."],
      },
      "clino-converter": {
        title: "Clino-Converter",
        kind: "Aplikasi Android",
        summary:
          "Aplikasi Android ringan untuk mengukur tinggi pohon dengan metode klinometer dua sudut: masukkan jarak ke pohon dan dua sudut bidik, lalu aplikasi menghitung tingginya — tanpa perlu memanjat. Dibuat untuk relawan lingkungan TREEO Indonesia, dwibahasa (ID/EN), dan tetap ringan di ponsel dengan RAM kecil.",
        captions: ["Metode klinometer dua sudut: satu jarak, dua sudut bidik.", "Masukkan angkanya di lapangan, aplikasi langsung menghitung tingginya."],
      },
      "tree-monitoring": {
        title: "Tree Monitoring",
        kind: "Aplikasi Android",
        summary:
          "Mengembangkan aplikasi Android native dwibahasa (ID/EN) untuk membantu petani dan petugas lapangan. Memfasilitasi identifikasi spesies tanaman, penilaian kesehatan pohon, pencatatan pengukuran DBH, serta pemetaan lahan berbasis GPS walk.",
        body: [
          "Saat ini masih dalam tahap prototipe UI; integrasi backend ditangani terpisah.",
        ],
        captions: ["Identifikasi spesies dan kesehatan pohon, langsung di lapangan.", "Pengukuran DBH dan pemetaan lahan dengan GPS walk."],
      },
      "ops-toolkit": {
        title: "Alat Otomatisasi Kantor",
        kind: "Alat Python",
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
    },
    { github: "Lihat di GitHub", website: "Kunjungi website" },
  ),
  moreProjectsHref: MORE_PROJECTS,
  skills: skills(
    ["Rekayasa Perangkat Lunak", "Customer Success & Hubungan Klien", "Operasional & Manajemen Proyek", "Lapangan, Riset & Data", "Logistik & Urusan Umum"],
    { title: "Bahasa", items: ["Inggris (Profesional)", "Indonesia (Bahasa Ibu)", "Mandarin (Pemula)"] },
    {
      title: "Penerapan Keahlian di Seluruh Peran Saya",
      labels: {
        communication: "Komunikasi & Hubungan Pemangku Kepentingan",
        fieldops: "Kunjungan Lapangan & Operasional di Lokasi",
        datamonitoring: "Pemantauan, Kualitas & Pelaporan Data",
        training: "Pelatihan & Dokumentasi Pengguna",
        uiux: "UI/UX & Desain Produk",
        opsmgmt: "Operasional & Manajemen Proses",
      },
      of: (n, total) => `${n} dari ${total} peran`,
    },
  ),
  experience: exps,
  caseStudy: {
    title: "Dari pohon di lapangan sampai laporan yang bisa dipercaya",
    lead: "Di TREEO Indonesia, data di balik setiap laporan berawal dari seseorang yang berdiri di samping pohon. Tugas saya adalah memastikan jalur dari lapangan, ke platform, hingga menjadi laporan berjalan lancar bagi semua yang terlibat.",
    steps: [
      {
        title: "Di lapangan",
        body: ["Saya mengunjungi mitra di lokasi, melatih mereka menggunakan aplikasi TREEO, dan melihat langsung di mana pekerjaan tersendat. Untuk relawan lingkungan TREEO Indonesia, saya membuat ", { text: "Clino-Converter", project: "clino-converter" }, ", aplikasi Android ringan yang mengubah satu jarak dan dua sudut klinometer menjadi tinggi pohon."],
      },
      {
        title: "Di platform",
        body: ["Data dari lima Mitra Penanaman Pohon masuk ke platform. Saya memantau aktivitas sistem harian dan menjaga kualitas data sebelum sampai ke laporan."],
      },
      {
        title: "Menjadi laporan",
        body: ["Pekerjaan merapikan data yang berulang saya pindahkan ke ", { text: "Otomatisasi Alur Kerja", project: "workflow-automation" }, ": skrip Python yang mengekstrak, memvalidasi, dan merapikan format file mentah secara terjadwal. Pekerjaan kecil lainnya masuk ke ", { text: "Alat Otomatisasi Kantor", project: "ops-toolkit" }, ", misalnya membuat tautan TREEO Cloud dari ID plot."],
      },
    ],
    outcome: "Hasilnya: [[lebih sedikit pekerjaan manual antara lapangan dan laporan]] — mitra mendapat dukungan langsung di lapangan, dan tim mendapat data yang bisa diandalkan.",
  },
  artifacts: toArtifacts(exps),
  contact: contact("id"),
  social: SOCIAL,
  ui: {
    sections: {
      now: "Saat Ini",
      projects: "Proyek",
      skills: "Keahlian",
      experience: "Pengalaman",
      caseStudy: "Studi Kasus",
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
    readMore: "Selengkapnya",
    visitSite: "Kunjungi website",
    opensNewTab: "terbuka di tab baru",
    galleryHint: "Gulir untuk menjelajah · Pilih untuk melihat lebih dekat",
    close: "Tutup",
    previous: "Sebelumnya",
    next: "Berikutnya",
    copied: "Disalin ke papan klip",
    downloadCv: "Unduh CV",
    sendMessage: "Kirim pesan",
    emailLabel: "Email",
    rights: "Hak cipta dilindungi undang-undang.",
    language: "Bahasa",
    moreProjects: "Ingin melihat lebih banyak? Lihat semua proyek saya di GitHub",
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
