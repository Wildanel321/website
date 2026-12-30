/**
 * Publikasi edukasi perkoperasian dan templat pengumuman Koperasi Saafari Abadi.
 * Catatan: Artikel kategori "Edukasi Koperasi" berisi pengetahuan umum perkoperasian Indonesia.
 * Kategori "Pengumuman" ditandai sebagai draf sampai berita resmi organisasi dipublikasikan.
 */
export const newsCategories = ['Semua', 'Edukasi Koperasi', 'Tata Kelola', 'Pengumuman'];

export const newsArticles = [
  {
    id: 'memahami-tiga-jenis-simpanan',
    slug: 'memahami-tiga-jenis-simpanan-koperasi',
    title: 'Memahami Perbedaan Simpanan Pokok, Simpanan Wajib, dan Simpanan Sukarela',
    category: 'Edukasi Koperasi',
    date: '2026-12-15',
    dateLabel: '15 Desember 2026',
    readTime: '3 menit baca',
    image: '/images/editorial-services.jpg',
    imageAlt: 'Ilustrasi pena kuningan dan kertas catatan di atas meja batu kapur',
    excerpt:
      'Setiap anggota koperasi simpan pinjam perlu memahami fungsi masing-masing jenis simpanan agar perencanaan keuangan pribadi tetap selaras dengan ketentuan organisasi.',
    isPlaceholder: false,
    content: [
      'Dalam koperasi simpan pinjam, permodalan dibangun secara gotong royong melalui iuran anggota. Secara umum, jenis simpanan terbagi menjadi tiga kelompok utama dengan fungsi dan aturan penarikan yang berbeda.',
      'Simpanan Pokok merupakan setoran wajib dengan nominal yang sama bagi setiap anggota dan dibayarkan satu kali pada saat resmi bergabung. Dana ini menjadi salah satu bukti keikutsertaan modal dasar anggota.',
      'Simpanan Wajib disetorkan secara berkala sesuai periode yang disepakati bersama dalam Anggaran Dasar dan Anggaran Rumah Tangga. Baik Simpanan Pokok maupun Simpanan Wajib tidak dapat diambil kembali selama keanggotaan masih aktif.',
      'Berbeda dari keduanya, Simpanan Sukarela bersifat pilihan dan fleksibel. Anggota dapat menyisihkan dana tambahan sesuai kemampuan, sementara tata cara penarikan mengikuti ketentuan khusus masing-masing koperasi.',
      'Untuk mengetahui nominal resmi, periode setoran, serta ketentuan penarikan yang berlaku di Koperasi Saafari Abadi, anggota dapat berkonsultasi langsung dengan pengurus.',
    ],
  },
  {
    id: 'peran-rat-dalam-koperasi',
    slug: 'peran-rapat-anggota-tahunan-dalam-tata-kelola',
    title: 'Mengenal Peran Rapat Anggota Tahunan dalam Tata Kelola Koperasi',
    category: 'Tata Kelola',
    date: '2026-12-08',
    dateLabel: '8 Desember 2026',
    readTime: '3 menit baca',
    image: '/images/editorial-interior.jpg',
    imageAlt: 'Ilustrasi ruang arsitektural bernuansa zamrud gelap dan batu kapur',
    excerpt:
      'Rapat Anggota Tahunan menjadi forum pemegang kekuasaan tertinggi di koperasi untuk mengevaluasi laporan pengurus, pengawas, serta menetapkan rencana kerja bersama.',
    isPlaceholder: false,
    content: [
      'Salah satu pembeda utama koperasi dibandingkan bentuk badan usaha lain terletak pada kedudukan anggota. Di dalam koperasi, setiap anggota mempunyai hak suara yang setara dalam menentukan arah kebijakan organisasi.',
      'Rapat Anggota Tahunan (RAT) menjadi wujud nyata kedaulatan anggota tersebut. Melalui forum tahunan ini, pengurus menyampaikan laporan pertanggungjawaban keuangan maupun program kerja selama satu tahun buku.',
      'Selain laporan pengurus, badan pengawas juga menyampaikan hasil pengawasan independen terhadap ketertiban administrasi dan kepatuhan pengelolaan dana.',
      'Hasil evaluasi bersama kemudian digunakan untuk menetapkan pembagian Sisa Hasil Usaha serta menyusun prioritas layanan untuk periode berikutnya.',
    ],
  },
  {
    id: 'pengumuman-resmi-menyusul',
    slug: 'format-pengumuman-kegiatan-koperasi',
    title: '[Draf Pengumuman] Jadwal Kegiatan dan Informasi Resmi Anggota',
    category: 'Pengumuman',
    date: '2026-12-01',
    dateLabel: 'Belum dipublikasikan',
    readTime: 'Templat',
    image: '/images/hero-poster.jpg',
    imageAlt: 'Ilustrasi arsitektural zamrud dan aksen kuningan sebagai latar pengumuman',
    excerpt:
      'Ruang ini disediakan untuk mempublikasikan undangan RAT, jadwal layanan khusus, atau berita kegiatan resmi Koperasi Saafari Abadi.',
    isPlaceholder: true,
    content: [
      'Artikel ini merupakan templat publikasi. Tidak ada jadwal kegiatan, tanggal RAT, maupun kebijakan resmi yang diumumkan di halaman ini.',
      'Pengelola website dapat memperbarui daftar berita secara langsung melalui file src/data/news.js dengan mengganti judul, tanggal publikasi, gambar dokumentasi resmi, dan isi artikel.',
    ],
  },
];
