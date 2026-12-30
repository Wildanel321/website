import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import Hero from '../components/Hero';
import Statistics from '../components/Statistics';
import SectionTitle from '../components/SectionTitle';
import ServiceCard from '../components/ServiceCard';
import NewsCard from '../components/NewsCard';
import CTASection from '../components/CTASection';
import PageTransition from '../components/PageTransition';
import { siteConfig } from '../data/profile';
import { savingsProducts } from '../data/services';
import { newsArticles } from '../data/news';

export default function HomePage() {
  const featuredSaving = savingsProducts[0];
  const secondarySavings = savingsProducts.slice(1);
  const latestArticles = newsArticles.slice(0, 3);

  return (
    <PageTransition>
      <SEO path="/" />
      <Hero hero={siteConfig.hero} />
      <Statistics items={siteConfig.statistics} />

      {/* Tentang Singkat */}
      <section className="section surface-light">
        <div className="container">
          <div className="split-grid">
            <div style={{ display: 'grid', gap: '1.25rem' }}>
              <SectionTitle
                eyebrow="Profil Koperasi"
                title="Dikelola Bersama untuk Kesejahteraan Anggota"
                lead={siteConfig.about.summary}
              />
              <p style={{ color: 'var(--color-text-muted)', maxWidth: '58ch' }}>
                Seluruh kebijakan mengenai simpanan, pinjaman, serta pembagian hasil usaha dibahas secara terbuka
                melalui forum Rapat Anggota Tahunan sesuai nilai dasar perkoperasian Indonesia.
              </p>
              <div style={{ paddingTop: '0.5rem' }}>
                <Link to="/tentang-kami" className="text-link">
                  Baca Profil & Sejarah Koperasi
                </Link>
              </div>
            </div>

            <figure className="editorial-frame" style={{ margin: 0 }}>
              <img
                src={siteConfig.editorialImages.interior}
                alt={siteConfig.editorialImages.interiorAlt}
                width="800"
                height="600"
                loading="lazy"
              />
              <figcaption className="editorial-caption">
                Ilustrasi arsitektural ruang pelayanan. Foto kantor resmi akan diperbarui menyusul.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <div className="container">
        <div className="motif-rule" aria-hidden="true" />
      </div>

      {/* Layanan Asimetris */}
      <section className="section surface-light">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '1.25rem',
              marginBottom: 'clamp(2rem, 4vw, 3rem)',
            }}
          >
            <div style={{ maxWidth: '60ch', display: 'grid', gap: '0.75rem' }}>
              <p className="eyebrow">Layanan Simpan Pinjam</p>
              <h2 style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.75rem)' }}>
                Tiga Instrumen Simpanan dan Fasilitas Pinjaman Anggota
              </h2>
            </div>
            <Link to="/layanan" className="btn btn-outline-dark">
              Lihat Ketentuan Lengkap
            </Link>
          </div>

          <div className="services-asymmetric">
            <ServiceCard product={featuredSaving} showLink />
            <div className="service-stack">
              {secondarySavings.map((product) => (
                <ServiceCard key={product.id} product={product} showLink />
              ))}
            </div>
          </div>

          <p style={{ marginTop: '1.25rem', fontSize: '0.86rem', color: 'var(--color-text-muted)' }}>
            Catatan keterbukaan: nominal simpanan, tarif jasa pinjaman, biaya administrasi, dan pilihan tenor resmi
            akan ditampilkan setelah dokumen ketetapan pengurus dan RAT diterima.
          </p>
        </div>
      </section>

      {/* Keunggulan Koperasi */}
      <section className="section surface-alt">
        <div className="container">
          <SectionTitle
            eyebrow="Prinsip Kerja"
            title="Nilai yang Menjadi Pegangan Pengelolaan"
            lead="Empat pendekatan utama yang diterapkan Koperasi Saafari Abadi dalam melayani anggota."
          />
          <div className="numbered-list">
            {siteConfig.about.advantages.map((item, idx) => (
              <div key={item.title} className="numbered-list-item">
                <span className="item-index">0{idx + 1}</span>
                <div style={{ display: 'grid', gap: '0.35rem' }}>
                  <h3 style={{ fontSize: '1.25rem' }}>{item.title}</h3>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '0.94rem' }}>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />

      {/* Publikasi Terbaru */}
      <section className="section surface-light">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '1.25rem',
              marginBottom: 'clamp(2rem, 4vw, 3rem)',
            }}
          >
            <div style={{ maxWidth: '58ch', display: 'grid', gap: '0.75rem' }}>
              <p className="eyebrow">Publikasi & Edukasi</p>
              <h2 style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.75rem)' }}>Berita dan Bacaan Perkoperasian</h2>
            </div>
            <Link to="/berita" className="text-link">
              Buka Seluruh Publikasi
            </Link>
          </div>

          <div className="grid-3">
            {latestArticles.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
