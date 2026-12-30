import { useMemo, useState } from 'react';
import SEO from '../components/SEO';
import Breadcrumb from '../components/Breadcrumb';
import GalleryGrid from '../components/GalleryGrid';
import Lightbox from '../components/Lightbox';
import PageTransition from '../components/PageTransition';
import { galleryCategories, galleryItems } from '../data/gallery';
import { siteConfig } from '../data/profile';

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'Semua') return galleryItems;
    return galleryItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setLightboxIndex(null);
  };

  return (
    <PageTransition>
      <SEO
        title="Galeri Dokumentasi"
        description={`Galeri visual dan slot dokumentasi kegiatan resmi ${siteConfig.name}.`}
        path="/galeri"
      />

      <section className="page-banner">
        <div className="container">
          <Breadcrumb items={[{ label: 'Beranda', to: '/' }, { label: 'Galeri' }]} />
          <h1>Galeri Dokumentasi</h1>
          <p className="page-banner-lead">
            Pratinjau visual dan slot dokumentasi resmi organisasi. Seluruh foto asli kantor dan kegiatan dapat
            diperbarui melalui folder public/images/ dan file src/data/gallery.js.
          </p>
        </div>
      </section>

      <section className="section surface-light">
        <div className="container">
          <div className="filter-bar" role="group" aria-label="Filter kategori galeri">
            {galleryCategories.map((category) => (
              <button
                key={category}
                type="button"
                className={`filter-btn ${activeCategory === category ? 'is-active' : ''}`}
                aria-pressed={activeCategory === category}
                onClick={() => handleCategoryChange(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <GalleryGrid items={filteredItems} onSelect={setLightboxIndex} />
        </div>
      </section>

      <Lightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </PageTransition>
  );
}
