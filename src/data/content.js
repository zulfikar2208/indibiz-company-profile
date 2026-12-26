import { Wifi, Gauge, Infinity as InfinityIcon, Network, Building2, FileText } from 'lucide-react';

// Sumber konten utama: https://daftarindihome.co.id/indibiz-telkom/
// Harga, promo, dan ketersediaan layanan dapat berubah sesuai wilayah & kebijakan; konfirmasi kembali sebelum berlangganan.
export const SOURCE_URL = 'https://daftarindihome.co.id/indibiz-telkom/';

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];

export const stats = [
  { value: 300, suffix: ' Mbps', label: 'Pilihan Bandwidth Maksimal (50–300 Mbps)' },
  { value: 2, suffix: ' Rasio', label: 'Pilihan Rasio Kecepatan (1:1 & 1:2)' },
  { value: 12, suffix: ' Bln', label: 'Masa Kontrak Berlangganan Minimal' },
  { value: 150, suffix: ' rb', label: 'Biaya Pemasangan Promo (Normal Rp500.000)' },
];

export const benefits = [
  'Unlimited tanpa FUP',
  'Pilihan rasio kecepatan 1:1 dan 1:2',
  'Koneksi fiber optik',
  'Tagihan pascabayar',
  'Bandwidth 50 Mbps hingga 300 Mbps',
  'Solusi operasional bisnis',
];

export const packages = [
  {
    id: 'basic',
    name: 'Paket Basic',
    summary: 'Internet bisnis unlimited tanpa FUP dengan rasio kecepatan 1:2 untuk operasional kantor, UMKM, dan toko.',
    rows: [
      { speed: '50 Mbps', promo: 'Rp320.000', normal: 'Rp387.000' },
      { speed: '75 Mbps', promo: 'Rp365.000', normal: 'Rp447.000' },
      { speed: '100 Mbps', promo: 'Rp440.000', normal: 'Rp557.000' },
      { speed: '150 Mbps', promo: 'Rp540.000', normal: 'Rp697.000' },
      { speed: '200 Mbps', promo: 'Rp675.000', normal: 'Rp877.000' },
      { speed: '300 Mbps', promo: 'Rp950.000', normal: 'Rp1.257.000' },
    ],
  },
  {
    id: 'bisnis',
    name: 'Paket Bisnis',
    ratio: 'Rasio 1:1',
    summary: 'Internet bisnis unlimited tanpa FUP dengan rasio kecepatan simetris 1:1 untuk kebutuhan operasional intensif.',
    rows: [
      { speed: '50 Mbps', promo: 'Rp355.000', normal: 'Rp439.000' },
      { speed: '75 Mbps', promo: 'Rp415.000', normal: 'Rp519.000' },
      { speed: '100 Mbps', promo: 'Rp535.000', normal: 'Rp669.000' },
      { speed: '150 Mbps', promo: 'Rp620.000', normal: 'Rp819.000' },
      { speed: '200 Mbps', promo: 'Rp790.000', normal: 'Rp1.049.000' },
      { speed: '300 Mbps', promo: 'Rp1.130.000', normal: 'Rp1.499.000' },
    ],
  },
];

export const packageFeatures = [
  'Unlimited tanpa FUP',
  'Basic menggunakan rasio 1:2',
  'Bisnis menggunakan rasio 1:1',
  'Biaya pemasangan promo Rp150.000',
  'Tagihan bulanan belum termasuk PPN',
];

export const terms = [
  'Harga paket belum termasuk PPN.',
  'Biaya pemasangan normal Rp500.000.',
  'Biaya pemasangan promo Rp150.000.',
  'Pembayaran menggunakan sistem pascabayar.',
  'Pembayaran tagihan setiap tanggal 5–20.',
  'Pemakaian bulan pertama dibayarkan pada bulan berikutnya.',
  'Masa kontrak minimal 12 bulan.',
  'Penghentian sebelum kontrak berakhir dapat dikenakan denda sesuai ketentuan.',
  'Harga, promo, dan ketersediaan paket dapat berubah sesuai wilayah dan kebijakan.',
];

export const services = [
  {
    icon: Wifi,
    title: 'Internet Bisnis Basic',
    text: 'Paket internet bisnis rasio 1:2 dengan pilihan kecepatan 50 Mbps hingga 300 Mbps. Promo mulai Rp320.000/bulan (normal Rp387.000).',
    tech: ['Rasio 1:2', '50–300 Mbps', 'Tanpa FUP'],
    points: [
      '50 Mbps: Rp320.000 promo (normal Rp387.000)',
      '75 Mbps: Rp365.000 promo (normal Rp447.000)',
      '100 Mbps: Rp440.000 promo (normal Rp557.000)',
      '150 Mbps: Rp540.000 promo (normal Rp697.000)',
      '200 Mbps: Rp675.000 promo (normal Rp877.000)',
      '300 Mbps: Rp950.000 promo (normal Rp1.257.000)',
    ],
  },
  {
    icon: InfinityIcon,
    title: 'Unlimited Internet Tanpa FUP',
    text: 'Akses internet bisnis tanpa batas kuota pemakaian wajar (FUP) untuk mendukung transaksi dan aktivitas digital sepanjang hari.',
    tech: ['Unlimited', 'Tanpa FUP'],
    points: [
      'Tanpa batasan kuota FUP bulanan',
      'Mendukung operasional toko, kantor, dan administrasi harian',
      'Harga & promo perlu dikonfirmasi kembali sesuai wilayah',
    ],
  },
  {
    icon: Network,
    title: 'Koneksi Fiber Optic',
    text: 'Jaringan fiber optik dari Telkom Indonesia yang dirancang mendukung konektivitas stabil untuk lingkungan kerja bisnis.',
    tech: ['Fiber Optic', 'Telkom Indonesia'],
    points: [
      'Pengecekan ketersediaan jaringan berdasarkan alamat lokasi',
      'Pemasangan perangkat oleh teknisi setelah registrasi disetujui',
      'Biaya pemasangan promo Rp150.000 (normal Rp500.000)',
    ],
  },
  {
    icon: Gauge,
    title: 'Internet Bisnis Rasio 1:1',
    text: 'Paket Bisnis dengan rasio kecepatan simetris 1:1 dari 50 Mbps hingga 300 Mbps. Promo mulai Rp355.000/bulan (normal Rp439.000).',
    tech: ['Rasio 1:1', '50–300 Mbps', 'Tanpa FUP'],
    points: [
      '50 Mbps: Rp355.000 promo (normal Rp439.000)',
      '75 Mbps: Rp415.000 promo (normal Rp519.000)',
      '100 Mbps: Rp535.000 promo (normal Rp669.000)',
      '150 Mbps: Rp620.000 promo (normal Rp819.000)',
      '200 Mbps: Rp790.000 promo (normal Rp1.049.000)',
      '300 Mbps: Rp1.130.000 promo (normal Rp1.499.000)',
    ],
  },
  {
    icon: Building2,
    title: 'Solusi Kantor & Perusahaan',
    text: 'Mendukung produktivitas kantor, UMKM, toko, rapat daring, akses sistem cloud, dan berbagai aktivitas operasional digital.',
    tech: ['Kantor', 'UMKM', 'Perusahaan'],
    points: [
      'Pilihan paket fleksibel sesuai skala usaha',
      'Mendukung kolaborasi daring dan unggah data harian',
      'Tersedia pilihan rasio 1:2 (Basic) maupun 1:1 (Bisnis)',
    ],
  },
  {
    icon: FileText,
    title: 'Ketentuan & Pembayaran',
    text: 'Sistem tagihan pascabayar setiap tanggal 5–20, kontrak minimal 12 bulan, dan harga bulanan belum termasuk PPN.',
    tech: ['Pascabayar', 'Min. 12 Bln', 'Belum PPN'],
    points: terms,
  },
];

export const steps = [
  {
    title: 'Cek Lokasi & Jaringan',
    text: 'Pelanggan mengirimkan alamat atau lokasi usaha untuk memastikan ketersediaan jaringan.',
  },
  {
    title: 'Pilih Paket',
    text: 'Pilih paket sesuai kebutuhan bandwidth dan operasional.',
  },
  {
    title: 'Registrasi & Verifikasi',
    text: 'Lengkapi data pendaftaran untuk proses pengajuan layanan.',
  },
  {
    title: 'Instalasi & Aktivasi',
    text: 'Teknisi melakukan pemasangan perangkat. Biaya pemasangan promo dibayarkan setelah instalasi selesai.',
  },
];

// Testimoni diambil langsung dari halaman sumber referensi daftarindihome.co.id/indibiz-telkom/
// (bukan klaim atau pengalaman pelanggan yang diverifikasi secara independen).
export const testimonials = [
  {
    quote: 'Sejak pasang Indibiz 100 Mbps di kantor cabang, rapat online tim dan akses sistem cloud jauh lebih lancar dibanding pakai jaringan biasa. Proses pendaftarannya juga cepat dan jelas.',
    name: 'Hendra Wijaya',
    role: 'Manajer Operasional Kantor • Semarang',
  },
  {
    quote: 'Untuk toko dan administrasi harian kami, paket Indibiz sangat membantu karena tidak khawatir kehabisan kuota saat upload data dan transaksi berjalan sepanjang hari.',
    name: 'Dewi Anggraini',
    role: 'Pemilik Usaha Dagang • Bandung',
  },
];

export const faqs = [
  {
    q: 'Apakah Indibiz cocok untuk kantor dan perusahaan?',
    a: 'Ya. Indibiz merupakan layanan konektivitas internet bisnis dari Telkom Indonesia yang dirancang untuk mendukung produktivitas kantor, UMKM, toko, dan perusahaan dengan pilihan paket 50 Mbps hingga 300 Mbps.',
  },
  {
    q: 'Berapa biaya pemasangan baru Indibiz?',
    a: 'Biaya pemasangan normal adalah Rp500.000 dengan biaya pemasangan promo Rp150.000 yang dibayarkan setelah instalasi selesai. Konfirmasi kembali ketersediaan promo sesuai wilayah Anda.',
  },
  {
    q: 'Apakah harga paket sudah termasuk PPN?',
    a: 'Belum. Seluruh harga tagihan bulanan paket Indibiz belum termasuk PPN sesuai ketentuan yang berlaku.',
  },
  {
    q: 'Kapan pembayaran tagihan dilakukan?',
    a: 'Pembayaran menggunakan sistem pascabayar setiap tanggal 5–20. Pemakaian pada bulan pertama dibayarkan pada bulan berikutnya.',
  },
  {
    q: 'Berapa lama masa kontrak berlangganan?',
    a: 'Masa kontrak minimal adalah 12 bulan. Penghentian layanan sebelum kontrak berakhir dapat dikenakan denda sesuai ketentuan.',
  },
];

export const solutionShowcase = [
  {
    id: 'basic-internet',
    category: 'Paket Basic • Rasio 1:2',
    title: 'Internet Bisnis Basic.',
    description: 'Solusi internet bisnis unlimited tanpa FUP dengan rasio 1:2 untuk mendukung operasional kantor, UMKM, dan toko setiap hari.',
    meta: 'Harga promo Rp320.000–Rp950.000/bln • Normal Rp387.000–Rp1.257.000/bln.',
    tags: ['Rasio 1:2', '50–300 Mbps', 'Tanpa FUP'],
    points: [
      '50 Mbps: Rp320.000 promo (normal Rp387.000)',
      '75 Mbps: Rp365.000 promo (normal Rp447.000)',
      '100 Mbps: Rp440.000 promo (normal Rp557.000)',
      '150 Mbps: Rp540.000 promo (normal Rp697.000)',
      '200 Mbps: Rp675.000 promo (normal Rp877.000)',
      '300 Mbps: Rp950.000 promo (normal Rp1.257.000)',
    ],
    widget: { label: 'Paket Basic', status: 'Promo', metrics: [['Mulai dari', 'Rp320.000'], ['Bandwidth', '50–300 Mbps']] },
    imageKey: 'business',
    imageAlt: 'Ruang kerja kantor modern dengan perangkat digital dan koneksi internet bisnis Indibiz',
    theme: {
      bg: '#d93e36',
      fg: '#ffffff',
      muted: 'rgba(255, 255, 255, 0.86)',
      line: 'rgba(255, 255, 255, 0.28)',
      chipBg: 'rgba(255, 255, 255, 0.12)',
      dot: '#ffd1cc',
    },
  },
  {
    id: 'bisnis-internet',
    category: 'Paket Bisnis • Rasio 1:1',
    title: 'Internet Bisnis Rasio 1:1.',
    description: 'Konektivitas internet bisnis dengan rasio kecepatan simetris 1:1 untuk kebutuhan unggah data, rapat daring, dan cloud.',
    meta: 'Harga promo Rp355.000–Rp1.130.000/bln • Normal Rp439.000–Rp1.499.000/bln.',
    tags: ['Rasio 1:1', '50–300 Mbps', 'Tanpa FUP'],
    points: [
      '50 Mbps: Rp355.000 promo (normal Rp439.000)',
      '75 Mbps: Rp415.000 promo (normal Rp519.000)',
      '100 Mbps: Rp535.000 promo (normal Rp669.000)',
      '150 Mbps: Rp620.000 promo (normal Rp819.000)',
      '200 Mbps: Rp790.000 promo (normal Rp1.049.000)',
      '300 Mbps: Rp1.130.000 promo (normal Rp1.499.000)',
    ],
    widget: { label: 'Paket Bisnis (1:1)', status: 'Promo', metrics: [['Mulai dari', 'Rp355.000'], ['Bandwidth', '50–300 Mbps']] },
    imageKey: 'dedicated',
    imageAlt: 'Rak server dan kabel jaringan perusahaan untuk koneksi internet bisnis rasio 1:1',
    theme: {
      bg: '#f0bc2e',
      fg: '#0b1633',
      muted: 'rgba(11, 22, 51, 0.82)',
      line: 'rgba(11, 22, 51, 0.22)',
      chipBg: 'rgba(11, 22, 51, 0.08)',
      dot: '#0b1633',
    },
  },
  {
    id: 'unlimited-tanpa-fup',
    category: 'Fitur Utama',
    title: 'Unlimited Tanpa FUP.',
    description: 'Nikmati pemakaian internet bisnis tanpa batas FUP agar aktivitas administrasi, cloud, dan transaksi tetap lancar.',
    meta: 'Tersedia pada seluruh pilihan paket Basic maupun Bisnis.',
    tags: ['Unlimited', 'Tanpa FUP', 'Operasional Harian'],
    points: [
      'Berlaku pada paket Basic (1:2) dan Bisnis (1:1)',
      'Mendukung kebutuhan unggah data dan rapat daring harian',
      'Tagihan bulanan pascabayar belum termasuk PPN',
    ],
    widget: { label: 'Pemakaian Data', status: 'Unlimited', metrics: [['Batas FUP', 'Tanpa FUP'], ['Sistem', 'Pascabayar']] },
    imageKey: 'wifi',
    imageAlt: 'Perangkat access point di ruang kerja modern yang terhubung internet bisnis tanpa FUP',
    theme: {
      bg: '#157f54',
      fg: '#ffffff',
      muted: 'rgba(255, 255, 255, 0.86)',
      line: 'rgba(255, 255, 255, 0.28)',
      chipBg: 'rgba(255, 255, 255, 0.12)',
      dot: '#a7f3d0',
    },
  },
  {
    id: 'fiber-optic',
    category: 'Infrastruktur Jaringan',
    title: 'Koneksi Fiber Optic.',
    description: 'Didukung jaringan fiber optik dari Telkom Indonesia dengan proses pengecekan ketersediaan berdasarkan lokasi usaha.',
    meta: 'Biaya pemasangan promo Rp150.000 (normal Rp500.000).',
    tags: ['Fiber Optic', 'Pasang Promo Rp150rb', 'Telkom Indonesia'],
    points: [
      'Pengecekan ketersediaan jaringan sebelum registrasi',
      'Pemasangan perangkat dilakukan langsung oleh teknisi',
      'Biaya pemasangan promo dibayarkan setelah instalasi selesai',
    ],
    widget: { label: 'Biaya Pasang', status: 'Promo', metrics: [['Promo', 'Rp150.000'], ['Normal', 'Rp500.000']] },
    imageKey: 'infrastructure',
    imageAlt: 'Kabel fiber optic tersusun rapi pada perangkat switch jaringan perusahaan',
    theme: {
      bg: '#123985',
      fg: '#ffffff',
      muted: 'rgba(255, 255, 255, 0.86)',
      line: 'rgba(255, 255, 255, 0.28)',
      chipBg: 'rgba(255, 255, 255, 0.12)',
      dot: '#93c5fd',
    },
  },
  {
    id: 'ketentuan-langganan',
    category: 'Syarat & Ketentuan',
    title: 'Transparan Sejak Awal.',
    description: 'Pembayaran sistem pascabayar setiap tanggal 5–20 dengan masa kontrak minimal 12 bulan untuk setiap paket Indibiz.',
    meta: 'Harga, promo, dan ketersediaan paket dapat berubah sesuai wilayah dan kebijakan.',
    tags: ['Pascabayar', 'Tgl 5–20', 'Min. 12 Bulan'],
    points: terms,
    widget: { label: 'Ketentuan Utama', status: 'Belum PPN', metrics: [['Kontrak', 'Min. 12 Bln'], ['Tagihan', 'Tgl 5–20']] },
    imageKey: 'connectivity',
    imageAlt: 'Ilustrasi 3D konektivitas digital kantor, toko, dan perusahaan yang terhubung',
    theme: {
      bg: '#5636b8',
      fg: '#ffffff',
      muted: 'rgba(255, 255, 255, 0.86)',
      line: 'rgba(255, 255, 255, 0.28)',
      chipBg: 'rgba(255, 255, 255, 0.12)',
      dot: '#ddd6fe',
    },
  },
];

export const pricingTabs = [
  {
    id: 'bisnis-pijar',
    label: 'Paket Bisnis + Pijar Sekolah',
    isPromo: false,
    isBundled: true,
    description: 'Paket internet bisnis yang dilengkapi Pijar Sekolah untuk mendukung pembelajaran dan pengelolaan data sekolah.',
    features: [
      'Belajar Interaktif & Modern',
      'Konektivitas Andal & Terintegrasi',
      'Manajemen Sekolah Efisien',
    ],
    plans: [
      { id: 'bisnis-pijar-50', speed: '50', unit: 'Mbps', price: 'Rp960.000', popular: false },
      { id: 'bisnis-pijar-75', speed: '75', unit: 'Mbps', price: 'Rp1.027.500', popular: false },
      { id: 'bisnis-pijar-100', speed: '100', unit: 'Mbps', price: 'Rp1.160.000', popular: false },
      { id: 'bisnis-pijar-150', speed: '150', unit: 'Mbps', price: 'Rp1.260.000', popular: false },
      { id: 'bisnis-pijar-200', speed: '200', unit: 'Mbps', price: 'Rp1.445.000', popular: false },
      { id: 'bisnis-pijar-300', speed: '300', unit: 'Mbps', price: 'Rp1.775.000', popular: false },
    ],
  },
  {
    id: 'bisnis-netmonk',
    label: 'Paket Bisnis + Netmonk HI',
    isPromo: false,
    isBundled: true,
    description: 'Netmonk digunakan untuk monitoring jaringan, sehingga apabila usaha memiliki beberapa cabang atau owner tidak standby di tempat, jaringan internet tetap bisa dipantau dari jarak jauh melalui aplikasi Netmonk.',
    features: [
      'Paket Bisnis',
      'Termasuk Netmonk HI',
      'Kecepatan hingga 300 Mbps',
    ],
    plans: [
      { id: 'bisnis-netmonk-50', speed: '50', unit: 'Mbps', price: 'Rp461.100', popular: false },
      { id: 'bisnis-netmonk-75', speed: '75', unit: 'Mbps', price: 'Rp528.600', popular: false },
      { id: 'bisnis-netmonk-100', speed: '100', unit: 'Mbps', price: 'Rp661.100', popular: false },
      { id: 'bisnis-netmonk-150', speed: '150', unit: 'Mbps', price: 'Rp761.100', popular: false },
      { id: 'bisnis-netmonk-200', speed: '200', unit: 'Mbps', price: 'Rp946.100', popular: false },
      { id: 'bisnis-netmonk-300', speed: '300', unit: 'Mbps', price: 'Rp1.276.100', popular: false },
    ],
  },
  {
    id: 'bisnis-promo',
    label: 'Paket Bisnis Promo',
    ratio: 'Rasio 1:1 • Promo',
    isPromo: true,
    description: 'Koneksi simetris 1:1 unlimited tanpa FUP untuk kantor, perusahaan, sistem cloud, dan rapat daring intensif.',
    features: [
      'Unlimited tanpa FUP',
      'Rasio Kecepatan 1:1',
      'Biaya Pasang Rp150.000',
    ],
    plans: [
      { id: 'bisnis-promo-50', speed: '50', unit: 'Mbps', normal: 'Rp439.000', price: 'Rp355.000', savings: 'Hemat Rp84.000', popular: false },
      { id: 'bisnis-promo-75', speed: '75', unit: 'Mbps', normal: 'Rp519.000', price: 'Rp415.000', savings: 'Hemat Rp104.000', popular: false },
      { id: 'bisnis-promo-100', speed: '100', unit: 'Mbps', normal: 'Rp669.000', price: 'Rp535.000', savings: 'Hemat Rp134.000', popular: true },
      { id: 'bisnis-promo-150', speed: '150', unit: 'Mbps', normal: 'Rp819.000', price: 'Rp620.000', savings: 'Hemat Rp199.000', popular: false },
      { id: 'bisnis-promo-200', speed: '200', unit: 'Mbps', normal: 'Rp1.049.000', price: 'Rp790.000', savings: 'Hemat Rp259.000', popular: false },
      { id: 'bisnis-promo-300', speed: '300', unit: 'Mbps', normal: 'Rp1.499.000', price: 'Rp1.130.000', savings: 'Hemat Rp369.000', popular: false },
    ],
  },
  {
    id: 'bisnis',
    label: 'Paket Bisnis',
    ratio: 'Rasio 1:1 • Normal',
    isPromo: false,
    description: 'Koneksi bisnis simetris 1:1 tanpa FUP dengan tarif normal untuk operasional kantor dan perusahaan.',
    features: [
      'Unlimited tanpa FUP',
      'Rasio Kecepatan 1:1',
      'Biaya Pasang Rp150.000',
    ],
    plans: [
      { id: 'bisnis-50', speed: '50', unit: 'Mbps', price: 'Rp439.000', popular: false },
      { id: 'bisnis-75', speed: '75', unit: 'Mbps', price: 'Rp519.000', popular: false },
      { id: 'bisnis-100', speed: '100', unit: 'Mbps', price: 'Rp669.000', popular: true },
      { id: 'bisnis-150', speed: '150', unit: 'Mbps', price: 'Rp819.000', popular: false },
      { id: 'bisnis-200', speed: '200', unit: 'Mbps', price: 'Rp1.049.000', popular: false },
      { id: 'bisnis-300', speed: '300', unit: 'Mbps', price: 'Rp1.499.000', popular: false },
    ],
  },
  {
    id: 'antares-eazy',
    label: 'Paket Bisnis + Antares Eazy',
    isPromo: false,
    isBundled: true,
    description: 'Antares memungkinkan CCTV dipantau secara aktif dari jarak jauh dan secara garis besar sudah termasuk bundling dengan perangkat IP Camera.',
    features: [
      'HSI Unlimited Bisnis',
      'Termasuk Antares Eazy',
      'Kecepatan hingga 300 Mbps',
    ],
    plans: [
      { id: 'antares-eazy-50', speed: '50', unit: 'Mbps', price: 'Rp474.000', popular: false },
      { id: 'antares-eazy-75', speed: '75', unit: 'Mbps', price: 'Rp554.000', popular: false },
      { id: 'antares-eazy-100', speed: '100', unit: 'Mbps', price: 'Rp704.000', popular: false },
      { id: 'antares-eazy-150', speed: '150', unit: 'Mbps', price: 'Rp854.000', popular: false },
      { id: 'antares-eazy-200', speed: '200', unit: 'Mbps', price: 'Rp1.084.000', popular: false },
      { id: 'antares-eazy-300', speed: '300', unit: 'Mbps', price: 'Rp1.534.000', popular: false },
    ],
  },
  {
    id: 'basic-oca',
    label: 'Paket Basic + OCA Breach Checker',
    isPromo: false,
    isBundled: true,
    description: 'Paket Basic yang dilengkapi OCA Breach Checker.',
    features: [
      'Paket Basic',
      'OCA Breach Checker',
      'Integrasi keamanan email agar tidak terblokir',
    ],
    plans: [
      { id: 'basic-oca-50', speed: '50', unit: 'Mbps', price: 'Rp390.500', popular: false },
      { id: 'basic-oca-75', speed: '75', unit: 'Mbps', price: 'Rp443.000', popular: false },
      { id: 'basic-oca-100', speed: '100', unit: 'Mbps', price: 'Rp530.500', popular: false },
      { id: 'basic-oca-150', speed: '150', unit: 'Mbps', price: 'Rp645.500', popular: false },
      { id: 'basic-oca-200', speed: '200', unit: 'Mbps', price: 'Rp780.500', popular: false },
      { id: 'basic-oca-300', speed: '300', unit: 'Mbps', price: 'Rp1.050.500', popular: false },
    ],
  },
  {
    id: 'bisnis-oca',
    label: 'Paket Bisnis + OCA Breach Checker',
    isPromo: false,
    isBundled: true,
    description: 'Paket Bisnis yang dilengkapi OCA Breach Checker.',
    features: [
      'Paket Bisnis',
      'OCA Breach Checker',
      'Integrasi keamanan email agar tidak terblokir',
    ],
    plans: [
      { id: 'bisnis-oca-50', speed: '50', unit: 'Mbps', price: 'Rp435.500', popular: false },
      { id: 'bisnis-oca-75', speed: '75', unit: 'Mbps', price: 'Rp503.000', popular: false },
      { id: 'bisnis-oca-100', speed: '100', unit: 'Mbps', price: 'Rp635.500', popular: false },
      { id: 'bisnis-oca-150', speed: '150', unit: 'Mbps', price: 'Rp735.500', popular: false },
      { id: 'bisnis-oca-200', speed: '200', unit: 'Mbps', price: 'Rp920.500', popular: false },
      { id: 'bisnis-oca-300', speed: '300', unit: 'Mbps', price: 'Rp1.250.500', popular: false },
    ],
  },
];

export const installationFee = {
  title: 'Installation Fee',
  normal: 'Rp500.000',
  promo: 'Rp150.000',
  note: 'Biaya pemasangan promo dibayarkan setelah instalasi selesai.',
};

export const pricingNotes = [
  'Harga belum termasuk PPN.',
  'Pembayaran dilakukan secara pascabayar.',
  'Tagihan dibayarkan setiap tanggal 5–20.',
  'Masa kontrak minimal 12 bulan.',
  'Promo dan ketersediaan paket mengikuti ketentuan yang berlaku.',
];

export const packageOptions = pricingTabs.flatMap((tab) =>
  tab.plans.map((p) => `${tab.label} ${p.speed} ${p.unit} — ${p.price}${tab.isBundled ? '' : tab.isPromo ? ' (promo)' : ' (normal)'}`),
);
