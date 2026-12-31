/**
 * Konfigurasi terpusat Koperasi Saafari Abadi.
 * Perbarui seluruh nilai placeholder di file ini sebelum publikasi resmi.
 * Jangan menggunakan URL tontonan YouTube sebagai videoUrl; gunakan tautan langsung file .mp4/.webm,
 * atau isi youtubeUrl agar tautan YouTube otomatis diputar sebagai embed latar yang berulang (loop).
 */
export const siteConfig = {
  siteUrl: 'https://ksp.saafariabadi.online',
  name: 'Koperasi Saafari Abadi',
  shortName: 'Saafari Abadi',
  tagline: 'Koperasi Berjaya Anggota Sejahtera',
  category: 'Koperasi Simpan Pinjam',
  // Logo lokal diunduh dari tautan yang diberikan pengguna.
  // Ganti file public/images/logo-koperasi.png atau ubah nilai ini bila logo resmi resolusi tinggi tersedia.
  logoUrl: '/images/logo-koperasi.png',
  logoAlt: 'Logo Koperasi Saafari Abadi',
  externalLogoFallback:
    'https://i.ibb.co.com/4Rp7W2Xt/pngtree-indonesian-cooperative-logo-vector-png-image-20454968.png',

  hero: {
    // Kosongkan string videoUrl bila video belum tersedia. Sistem akan menampilkan poster statis secara penuh.
    // Contoh: "https://cdn.domain-anda.id/video/saafari-hero.mp4"
    videoUrl: '',
    // Video profil yang diputar berulang (loop) sebagai latar hero. Poster lokal dipakai
    // sebagai fallback selama video dimuat atau pada koneksi save-data/sangat lambat.
    youtubeUrl: 'https://youtu.be/R2Yb2lYnTRg',
    poster: '/images/hero-poster.jpg',
    posterAlt: 'Lobi arsitektural bernuansa zamrud gelap dan aksen kuningan Koperasi Saafari Abadi',
    title: 'Koperasi Saafari Abadi',
    subtitle: 'Bersama Membangun Masa Depan Sejahtera',
    description:
      'Wadah simpan pinjam yang dikelola secara kekeluargaan, transparan, dan berorientasi pada kemajuan ekonomi bersama seluruh anggota.',
  },

  // Data kontak resmi. Isi nilai string kosong hanya dengan data resmi terverifikasi.
  contact: {
    address:
      'J55V+JP6, Jalan Genteng, Toyamas, Wringinrejo, Kec. Gambiran, Kabupaten Banyuwangi, Jawa Timur 68486',
    addressPlaceholder: '[Alamat resmi kantor koperasi belum dikonfigurasi]',
    city: 'Kabupaten Banyuwangi, Jawa Timur',
    whatsappNumber: '087780975115', // TODO: Format internasional tanpa +, contoh: "6281234567890"
    whatsappDisplayPlaceholder: '[Nomor WhatsApp resmi belum dikonfigurasi]',
    whatsappDefaultMessage:
      'Halo Pengurus Koperasi Saafari Abadi, saya ingin memperoleh informasi mengenai layanan dan keanggotaan.',
    email: 'info@saafariabadi.online', // TODO: Contoh: "info@koperasisaafariabadi.id"
    emailPlaceholder: '',
    officeHours: [
      { day: 'Senin sampai Jumat', hours: '[Jadwal operasional resmi menyusul]' },
      { day: 'Sabtu, Minggu & Hari Libur', hours: '[Jadwal operasional resmi menyusul]' },
    ],
    mapsEmbedUrl: 'https://maps.google.com/maps?q=KSP+Saafari+Abadi&hl=id&z=16&output=embed',
    mapsExternalUrl: 'https://www.google.com/maps?hl=id&ftid=0x2dd15581a1cc8375:0xfd922e909ad6b080',
  },

  legal: {
    legalEntityNumber: '', // TODO: Nomor Badan Hukum Kemenkop / AHU
    establishmentDate: '', // TODO: Tanggal pendirian resmi
    nikNumber: '', // TODO: Nomor Induk Koperasi (NIK)
    lastUpdatedPrivacy: '30 Desember 2026',
  },

  // Statistik ditampilkan secara jujur sebagai placeholder terlabel sampai data resmi diisi.
  statistics: [
    {
      id: 'members',
      label: 'Anggota Aktif',
      value: null, // Isi angka asli, contoh: 420
      suffix: '',
      placeholderLabel: 'Data resmi menyusul',
      note: 'Diperbarui berkala berdasarkan buku daftar anggota.',
    },
    {
      id: 'savings-products',
      label: 'Produk Simpanan',
      value: 3,
      suffix: '',
      placeholderLabel: '',
      note: 'Simpanan Pokok, Simpanan Wajib, dan Simpanan Sukarela.',
    },
    {
      id: 'rat-period',
      label: 'Pelaksanaan RAT',
      value: null, // Isi tahun atau frekuensi resmi
      suffix: '',
      placeholderLabel: 'Data resmi menyusul',
      note: 'Rapat Anggota Tahunan sebagai pemegang kekuasaan tertinggi.',
    },
    {
      id: 'service-area',
      label: 'Wilayah Layanan',
      value: null,
      suffix: '',
      placeholderLabel: 'Data resmi menyusul',
      note: 'Sesuai cakupan Anggaran Dasar dan Anggaran Rumah Tangga.',
    },
  ],

  about: {
    summary:
      'Koperasi Saafari Abadi merupakan lembaga simpan pinjam yang menempatkan anggota sebagai pemilik sekaligus pengguna jasa utama. Seluruh arah kebijakan dan pertanggungjawaban dikelola melalui musyawarah anggota.',
    history: [
      {
        period: 'Pendirian',
        title: 'Inisiasi Pembentukan Koperasi',
        description:
          '[Ringkasan sejarah pendirian resmi Koperasi Saafari Abadi dapat diisi pada src/data/profile.js setelah dokumen akta pendirian terverifikasi.]',
      },
      {
        period: 'Pengembangan',
        title: 'Penguatan Tata Kelola Simpan Pinjam',
        description:
          '[Tonggak perkembangan kelembagaan, pembukaan unit layanan, serta pencapaian historis resmi akan diperbarui di bagian ini.]',
      },
      {
        period: 'Masa Kini',
        title: 'Keterbukaan Informasi Digital',
        description:
          'Kehadiran laman profil ini menjadi sarana komunikasi resmi untuk mempermudah akses informasi layanan, keanggotaan, dan dokumentasi organisasi.',
      },
    ],
    vision:
      'Menjadi koperasi modern akuntabel dan terpercaya',
    missions: [
      'Menyelenggarakan layanan simpan pinjam yang tertib administrasi dan mudah dipahami anggota.',
      'Menerapkan prinsip keterbukaan informasi serta pelaporan keuangan yang dapat dipertanggungjawabkan dalam Rapat Anggota Tahunan.',
      'Menumbuhkan budaya menabung dan pengelolaan keuangan yang sehat di kalangan anggota.',
      'Menjalankan kegiatan usaha dengan menjunjung asas kekeluargaan dan nilai koperasi Indonesia.',
    ],
    values: [
      {
        code: '01',
        title: 'Amanah',
        description: 'Menjaga kepercayaan anggota melalui pengelolaan dana dan pencatatan yang bertanggung jawab.',
      },
      {
        code: '02',
        title: 'Transparan',
        description: 'Menyajikan informasi layanan, ketentuan, dan laporan organisasi secara jelas kepada seluruh anggota.',
      },
      {
        code: '03',
        title: 'Kekeluargaan',
        description: 'Mengutamakan musyawarah dan gotong royong dalam pengambilan keputusan maupun pelayanan.',
      },
      {
        code: '04',
        title: 'Disiplin',
        description: 'Menjalankan ketentuan Anggaran Dasar, Anggaran Rumah Tangga, dan standar operasional secara konsisten.',
      },
    ],
    principles: [
      'Keanggotaan bersifat sukarela dan terbuka.',
      'Pengelolaan dilakukan secara demokratis.',
      'Pembagian sisa hasil usaha dilakukan secara adil sebanding dengan besarnya jasa usaha masing-masing anggota.',
      'Pemberian balas jasa yang terbatas terhadap modal.',
      'Kemandirian.',
      'Pendidikan perkoperasian.',
      'Kerja sama antar koperasi.',
    ],
    chairmanMessage: {
      name: 'Aries Irmawan',
      role: 'Ketua Pengurus Koperasi Saafari Abadi',
      photo: '', // TODO: Masukkan path foto resmi di /images/pengurus/...
      quote:
        'Bersama KSP Saafari Abadi Sejahtera bukan hanya mimpi ',
    },
    identityFacts: [
      { label: 'Nama Resmi', value: 'Koperasi Saafari Abadi' },
      { label: 'Bidang Usaha', value: 'Koperasi Simpan Pinjam' },
      { label: 'Nomor Badan Hukum', value: '[Menyusul sesuai akta resmi]' },
      { label: 'Nomor Induk Koperasi', value: '[Menyusul sesuai pendaftaran resmi]' },
      { label: 'Tanggal Pendirian', value: '[Menyusul sesuai akta resmi]' },
      { label: 'Kedudukan', value: 'Wringinrejo, Kec. Gambiran, Kabupaten Banyuwangi, Jawa Timur 68486' },
    ],
    advantages: [
      {
        title: 'Kepemilikan Bersama Anggota',
        description: 'Setiap keputusan strategis ditetapkan bersama melalui Rapat Anggota sebagai pemegang kekuasaan tertinggi.',
      },
      {
        title: 'Informasi Ketentuan Terbuka',
        description: 'Jenis simpanan, syarat pengajuan, dan prosedur administrasi disampaikan secara tertulis sebelum transaksi.',
      },
      {
        title: 'Pendekatan Kekeluargaan',
        description: 'Komunikasi langsung dengan pengurus untuk membahas kebutuhan simpanan maupun rencana pembiayaan anggota.',
      },
      {
        title: 'Pelaporan Berkala',
        description: 'Pertanggungjawaban kepengurusan dan pengawasan disampaikan secara terjadwal pada forum anggota.',
      },
    ],
  },

  editorialImages: {
    interior: '/images/editorial-interior.jpg',
    interiorAlt: 'Ilustrasi interior arsitektural bernuansa zamrud dan batu kapur hangat',
    services: '/images/editorial-services.jpg',
    servicesAlt: 'Ilustrasi pena kuningan dan dokumen administrasi di atas meja batu kapur',
  },
};
