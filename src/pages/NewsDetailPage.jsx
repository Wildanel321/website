import { Link, useParams } from 'react-router-dom';
import SEO from '../components/SEO';
import Breadcrumb from '../components/Breadcrumb';
import NewsCard from '../components/NewsCard';
import PageTransition from '../components/PageTransition';
import { newsArticles } from '../data/news';
import { siteConfig } from '../data/profile';

export default function NewsDetailPage() {
  const { slug } = useParams();
  const article = newsArticles.find((item) => item.slug === slug);

  if (!article) {
    return (
      <PageTransition>
        <SEO title="Artikel Tidak Ditemukan" path={`/berita/${slug || ''}`} />
        <section className="page-banner">
          <div className="container">
            <Breadcrumb
              items={[
                { label: 'Beranda', to: '/' },
                { label: 'Berita', to: '/berita' },
                { label: 'Tidak Ditemukan' },
              ]}
            />
            <h1>Artikel Tidak Ditemukan</h1>
            <p className="page-banner-lead">
              Tautan publikasi yang Anda buka tidak tersedia atau telah dipindahkan.
            </p>
            <div style={{ marginTop: '1.5rem' }}>
              <Link to="/berita" className="btn btn-gold">
                Kembali ke Daftar Berita
              </Link>
            </div>
          </div>
        </section>
      </PageTransition>
    );
  }

  const related = newsArticles.filter((item) => item.id !== article.id).slice(0, 2);

  return (
    <PageTransition>
      <SEO
        title={article.title}
        description={article.excerpt}
        path={`/berita/${article.slug}`}
        image={`${siteConfig.siteUrl.replace(/\/$/, '')}${article.image}`}
      />

      <section className="page-banner">
        <div className="container-narrow">
          <Breadcrumb
            items={[
              { label: 'Beranda', to: '/' },
              { label: 'Berita', to: '/berita' },
              { label: article.category },
            ]}
          />
          <div style={{ marginTop: '1.25rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
            <span className="eyebrow eyebrow-light">{article.category}</span>
            <span style={{ color: 'var(--color-text-on-dark-muted)', fontSize: '0.86rem' }}>
              {article.dateLabel}
            </span>
            <span style={{ color: 'var(--color-text-on-dark-muted)', fontSize: '0.86rem' }}>
              {article.readTime}
            </span>
          </div>
          <h1 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.85rem)' }}>{article.title}</h1>
        </div>
      </section>

      <article className="section surface-light">
        <div className="container-narrow">
          <figure className="editorial-frame" style={{ margin: '0 0 2rem' }}>
            <img
              src={article.image}
              alt={article.imageAlt}
              width="960"
              height="600"
            />
            <figcaption className="editorial-caption">
              Ilustrasi visual artikel. {article.isPlaceholder ? 'Entri ini berupa draf templat.' : 'Konten edukasi umum perkoperasian.'}
            </figcaption>
          </figure>

          <div style={{ display: 'grid', gap: '1.25rem', fontSize: '1.03rem', lineHeight: 1.8 }}>
            {article.content.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--color-border)' }}>
            <Link to="/berita" className="text-link">
              Kembali ke Seluruh Publikasi
            </Link>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section surface-alt">
          <div className="container">
            <h2 style={{ fontSize: 'clamp(1.5rem, 2.6vw, 2.1rem)', marginBottom: '1.75rem' }}>
              Publikasi Terkait
            </h2>
            <div className="grid-2">
              {related.map((item) => (
                <NewsCard key={item.id} article={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </PageTransition>
  );
}
