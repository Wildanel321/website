/**
 * Data layanan simpan pinjam Koperasi Saafari Abadi.
 * PENTING: Jangan mengisi nominal, persentase jasa, bunga, tenor, atau biaya fiktif.
 * Perbarui nilai placeholder di bawah sesuai keputusan RAT dan AD/ART resmi.
 */
export const savingsProducts = [
  {
    id: 'simpanan-pokok',
    code: '01',
    name: 'Simpanan Pokok',
    category: 'Modal Sendiri',
    summary:
      'Sejumlah uang yang sama banyaknya yang wajib dibayarkan oleh anggota kepada koperasi pada saat masuk menjadi anggota.',
    amountLabel: '[Nominal sesuai AD/ART resmi]',
    frequencyLabel: 'Dibayarkan satu kali saat pendaftaran',
    withdrawalRule: 'Tidak dapat diambil kembali selama yang bersangkutan masih menjadi anggota.',
    featured: true,
  },
  {
    id: 'simpanan-wajib',
    code: '02',
    name: 'Simpanan Wajib',
    category: 'Modal Sendiri',
    summary:
      'Simpanan tertentu yang wajib dibayar oleh anggota dalam waktu dan kesempatan tertentu guna memperkuat permodalan bersama.',
    amountLabel: '[Nominal sesuai AD/ART resmi]',
    frequencyLabel: '[Periode setoran sesuai ketetapan pengurus/RAT]',
    withdrawalRule: 'Tidak dapat diambil kembali selama yang bersangkutan masih menjadi anggota.',
    featured: false,
  },
  {
    id: 'simpanan-sukarela',
    code: '03',
    name: 'Simpanan Sukarela',
    category: 'Simpanan Anggota',
    summary:
      'Simpanan yang disetor secara sukarela oleh anggota sebagai sarana menabung dengan ketentuan yang lebih fleksibel.',
    amountLabel: '[Ketentuan setoran minimum menyusul]',
    frequencyLabel: 'Fleksibel sesuai kemampuan anggota',
    withdrawalRule: '[Ketentuan penarikan sesuai peraturan khusus koperasi]',
    featured: false,
  },
];

export const loanProduct = {
  id: 'pinjaman-anggota',
  code: '04',
  name: 'Pinjaman Anggota',
  summary:
    'Fasilitas pembiayaan khusus bagi anggota aktif yang telah memenuhi syarat keanggotaan serta evaluasi kemampuan bayar oleh pengurus.',
  terms: [
    { label: 'Sasaran Penerima', value: 'Anggota aktif Koperasi Saafari Abadi' },
    { label: 'Plafon Pinjaman', value: '[Nominal maksimum sesuai kebijakan resmi]' },
    { label: 'Jasa / Margin Pinjaman', value: '[Tarif resmi ditetapkan dalam rapat pengurus dan RAT]' },
    { label: 'Jangka Waktu (Tenor)', value: '[Pilihan tenor sesuai ketentuan produk resmi]' },
    { label: 'Biaya Administrasi', value: '[Rincian biaya resmi menyusul]' },
    { label: 'Jaminan / Agunan', value: '[Persyaratan agunan sesuai kategori pinjaman resmi]' },
  ],
  requirements: [
    'Berstatus sebagai anggota aktif dan telah melunasi simpanan pokok serta simpanan wajib berjalan.',
    'Mengisi formulir permohonan pinjaman resmi yang disediakan kantor koperasi.',
    'Melampirkan salinan identitas diri yang masih berlaku dan dokumen pendukung sesuai ketentuan resmi.',
    '[Tambahan persyaratan khusus akan diperbarui sesuai peraturan pinjaman yang berlaku.]',
  ],
  applicationSteps: [
    {
      step: '01',
      title: 'Konsultasi Awal',
      description: 'Anggota menghubungi pengurus untuk memperoleh penjelasan ketentuan pinjaman yang sedang berlaku.',
    },
    {
      step: '02',
      title: 'Pengajuan Formulir dan Berkas',
      description: 'Anggota mengisi formulir pengajuan dan menyerahkan dokumen kelengkapan administrasi.',
    },
    {
      step: '03',
      title: 'Peninjauan Kelayakan',
      description: 'Pengurus melakukan verifikasi keanggotaan, riwayat simpanan, serta kemampuan pengembalian.',
    },
    {
      step: '04',
      title: 'Persetujuan dan Akad',
      description: 'Apabila disetujui, kedua pihak menandatangani perjanjian tertulis sebelum pencairan dilaksanakan.',
    },
  ],
};

export const serviceFaqs = [
  {
    id: 'faq-non-anggota',
    question: 'Apakah masyarakat non-anggota dapat mengajukan pinjaman di Koperasi Saafari Abadi?',
    answer:
      'Sesuai prinsip layanan koperasi simpan pinjam, fasilitas pinjaman diperuntukkan bagi anggota aktif yang telah memenuhi syarat keanggotaan. Calon anggota dipersilakan menyelesaikan proses pendaftaran terlebih dahulu.',
  },
  {
    id: 'faq-bunga-tenor',
    question: 'Di mana saya dapat mengetahui rincian nominal simpanan, jasa pinjaman, dan pilihan tenor resmi?',
    answer:
      'Angka resmi mengenai simpanan, jasa pinjaman, biaya administrasi, dan tenor tidak ditampilkan sebelum dokumen ketetapan pengurus dan RAT diterima. Silakan hubungi kontak resmi koperasi untuk informasi terkini.',
  },
  {
    id: 'faq-pengajuan-online',
    question: 'Apakah formulir di website ini langsung memproses pengajuan simpanan atau pinjaman?',
    answer:
      'Tidak. Website ini tidak memiliki backend maupun penyimpanan data transaksi. Formulir pada halaman Kontak hanya berfungsi meneruskan pesan awal ke email atau WhatsApp resmi yang dikonfigurasi.',
  },
  {
    id: 'faq-simpanan-pokok-wajib',
    question: 'Apa perbedaan utama antara Simpanan Pokok, Simpanan Wajib, dan Simpanan Sukarela?',
    answer:
      'Simpanan Pokok dibayarkan satu kali saat pertama kali menjadi anggota, Simpanan Wajib disetor secara berkala, dan keduanya tidak dapat ditarik selama masih berstatus anggota. Simpanan Sukarela bersifat tidak wajib dengan ketentuan penarikan sesuai peraturan khusus koperasi.',
  },
];
