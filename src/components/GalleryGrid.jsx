import { Image as ImageIcon } from 'lucide-react';

export default function GalleryGrid({ items, onSelect }) {
  if (items.length === 0) {
    return (
      <div className="empty-state" role="status">
        <ImageIcon size={28} aria-hidden="true" />
        <p style={{ fontWeight: 600, color: 'var(--color-primary)' }}>
          Belum ada dokumentasi pada kategori ini.
        </p>
        <p style={{ fontSize: '0.9rem' }}>
          Pilih kategori lain untuk melihat pratinjau galeri yang tersedia.
        </p>
      </div>
    );
  }

  return (
    <div className="gallery-grid">
      {items.map((item, idx) => (
        <button
          key={item.id}
          type="button"
          className="gallery-tile"
          onClick={() => onSelect(idx)}
          aria-label={`Buka pratinjau ${item.title}`}
        >
          <div className="gallery-tile-media">
            {item.image ? (
              <img
                src={item.image}
                alt={item.alt}
                width="640"
                height="480"
                loading="lazy"
              />
            ) : (
              <div className="gallery-placeholder-box">
                <ImageIcon size={28} aria-hidden="true" />
                <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.05rem' }}>
                  Dokumentasi Menyusul
                </span>
                <span style={{ fontSize: '0.78rem', color: 'var(--color-text-on-dark-muted)' }}>
                  Slot foto resmi {item.category.toLowerCase()}
                </span>
              </div>
            )}
          </div>
          <div className="gallery-tile-caption">
            <span className="gallery-tile-cat">{item.category}</span>
            <span className="gallery-tile-title">{item.title}</span>
          </div>
        </button>
      ))}
    </div>
  );
}
