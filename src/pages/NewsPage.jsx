import { useMemo, useState } from 'react';
import SEO from '../components/SEO';
import Breadcrumb from '../components/Breadcrumb';
import NewsCard from '../components/NewsCard';
import PageTransition from '../components/PageTransition';
import { newsArticles, newsCategories } from '../data/news';
import { siteConfig } from '../data/profile';

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState('Semua');

  const filteredArticles = useMemo(() => {
    if (activeCategory === 'Semua') return newsArticles;
    return newsArticles.filter((article) => article.category === activeCategory);
  }, [activeCategory]);

  return (
    <PageTransition>
      <SEO
        title="Berita & Publikasi"
        description={`Publikasi edukasi perkoperasian, tata kelola, dan ruang pengumuman resmi ${siteConfig.name}.`}
        path="/berita"
      />

      <section className="page-banner">
        <div className="container">
          <Breadcrumb items={[{ label: 'Beranda', to: '/' }, { label: 'Berita' }]} />
          <h1>Berita & Publikasi</h1>
          <p className="page-banner-lead">
            Bacaan umum mengenai perkoperasian, tata kelola, serta ruang resmi pengumuman kegiatan organisasi.
          </p>
        </div>
      </section>

      <section className="section surface-light">
        <div className="container">
          <div className="filter-bar" role="group" aria-label="Filter kategori berita">
            {newsCategories.map((category) => (
              <button
                key={category}
                type="button"
                className={`filter-btn ${activeCategory === category ? 'is-active' : ''}`}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {filteredArticles.length === 0 ? (
            <div className="empty-state" role="status">
              <p style={{ fontWeight: 600, color: 'var(--color-primary)' }}>
                Belum ada publikasi pada kategori "{activeCategory}".
              </p>
              <button type="button" className="btn btn-outline-dark" onClick={() => setActiveCategory('Semua')}>
                Tampilkan Semua Publikasi
              </button>
            </div>
          ) : (
            <div className="grid-3">
              {filteredArticles.map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
