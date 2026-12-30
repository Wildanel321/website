import SEO from '../components/SEO';
import Breadcrumb from '../components/Breadcrumb';
import PageTransition from '../components/PageTransition';
import { siteConfig } from '../data/profile';

export default function PrivacyPolicyPage() {
  return (
    <PageTransition>
      <SEO
        title="Kebijakan Privasi"
        description={`Penjelasan pengelolaan data pengunjung pada website profil statis ${siteConfig.name}.`}
        path="/kebijakan-privasi"
      />

      <section className="page-banner">
        <div className="container-narrow">
          <Breadcrumb items={[{ label: 'Beranda', to: '/' }, { label: 'Kebijakan Privasi' }]} />
          <h1>Kebijakan Privasi</h1>
          <p className="page-banner-lead">
            Pembaruan terakhir: {siteConfig.legal.lastUpdatedPrivacy}.
          </p>
        </div>
      </section>

      <section className="section surface-light">
        <div className="container-narrow" style={{ display: 'grid', gap: '2rem', lineHeight: 1.8 }}>
          <div style={{ display: 'grid', gap: '0.6rem' }}>
            <h2 style={{ fontSize: '1.45rem' }}>1. Ruang Lingkup Situs</h2>
            <p>
              Website {siteConfig.name} adalah situs informasi profil statis. Situs ini tidak memiliki sistem login,
              tidak menggunakan basis data, tidak menyimpan formulir pada server, dan tidak memproses transaksi
              keuangan secara daring.
            </p>
          </div>

          <div style={{ display: 'grid', gap: '0.6rem' }}>
            <h2 style={{ fontSize: '1.45rem' }}>2. Data yang Dimasukkan pada Formulir Kontak</h2>
            <p>
              Nama, alamat email, topik, dan isi pesan yang Anda ketik pada halaman Kontak hanya diproses sementara
              di peramban Anda untuk menyusun tautan pesan menuju aplikasi WhatsApp atau aplikasi email perangkat
              Anda. Pengiriman data baru terjadi apabila Anda secara aktif menekan tombol kirim di aplikasi eksternal
              tersebut.
            </p>
          </div>

          <div style={{ display: 'grid', gap: '0.6rem' }}>
            <h2 style={{ fontSize: '1.45rem' }}>3. Layanan Pihak Ketiga</h2>
            <p>
              Situs ini dapat memuat font dari Google Fonts, aset media eksternal (seperti video latar apabila
              dikonfigurasi pengelola), serta tautan atau peta dari Google Maps. Pengelolaan data oleh layanan pihak
              ketiga tersebut tunduk pada kebijakan privasi masing-masing penyedia.
            </p>
          </div>

          <div style={{ display: 'grid', gap: '0.6rem' }}>
            <h2 style={{ fontSize: '1.45rem' }}>4. Keamanan Informasi Pribadi</h2>
            <p>
              Mohon tidak mengirimkan data sensitif seperti salinan KTP, nomor rekening, atau kata sandi melalui
              formulir publik di situs ini. Penyerahan dokumen keanggotaan resmi dilakukan secara langsung sesuai
              prosedur pengurus.
            </p>
          </div>

          <div style={{ display: 'grid', gap: '0.6rem' }}>
            <h2 style={{ fontSize: '1.45rem' }}>5. Kontak Terkait Privasi</h2>
            <p>
              Apabila terdapat pertanyaan terkait kebijakan ini, silakan hubungi pengurus melalui saluran resmi yang
              tercantum pada halaman Kontak setelah data resmi dikonfigurasi.
            </p>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
