import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import PageTransition from '../components/PageTransition';

export default function NotFoundPage() {
  return (
    <PageTransition>
      <SEO title="Halaman Tidak Ditemukan" path="/404" />
      <section
        className="section surface-dark"
        style={{ minHeight: '72dvh', display: 'flex', alignItems: 'center', paddingTop: 'calc(var(--nav-height) + 3rem)' }}
      >
        <div className="container-narrow" style={{ textAlign: 'center', display: 'grid', gap: '1.25rem', justifyItems: 'center' }}>
          <p className="eyebrow eyebrow-light">Kesalahan 404</p>
          <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.6rem)' }}>Halaman Tidak Ditemukan</h1>
          <p style={{ color: 'var(--color-text-on-dark-muted)', maxWidth: '50ch' }}>
            Alamat halaman yang Anda tuju tidak tersedia atau telah diubah. Silakan kembali ke beranda atau pilih
            menu navigasi utama.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', justifyContent: 'center', marginTop: '0.5rem' }}>
            <Link to="/" className="btn btn-gold">
              Kembali ke Beranda
            </Link>
            <Link to="/kontak" className="btn btn-outline-light">
              Buka Halaman Kontak
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
