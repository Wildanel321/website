import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, Image as ImageIcon, X } from 'lucide-react';

export default function Lightbox({ items, activeIndex, onClose, onNavigate }) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const current = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onNavigate((activeIndex + 1) % items.length);
      if (event.key === 'ArrowLeft') onNavigate((activeIndex - 1 + items.length) % items.length);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  if (!isOpen || !current) return null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Pratinjau galeri: ${current.title}`}
      onClick={onClose}
    >
      <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-topbar">
          <div>
            <p style={{ fontSize: '0.78rem', color: 'var(--color-champagne)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              {current.category} ({activeIndex + 1} / {items.length})
            </p>
            <h2 style={{ color: 'var(--color-surface)', fontSize: '1.3rem', marginTop: '0.15rem' }}>
              {current.title}
            </h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Tutup pratinjau galeri">
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="lightbox-frame">
          {current.image ? (
            <img src={current.image} alt={current.alt} />
          ) : (
            <div className="gallery-placeholder-box">
              <ImageIcon size={36} aria-hidden="true" />
              <p style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem' }}>
                Foto Dokumentasi Resmi Menyusul
              </p>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-on-dark-muted)', maxWidth: '42ch' }}>
                Ganti entri ini pada file src/data/gallery.js setelah foto resmi tersedia.
              </p>
            </div>
          )}
        </div>

        <div className="lightbox-controls">
          <p style={{ color: 'var(--color-text-on-dark-muted)', fontSize: '0.9rem', maxWidth: '62ch' }}>
            {current.caption}
          </p>
          <div style={{ display: 'flex', gap: '0.6rem' }}>
            <button
              type="button"
              className="icon-btn"
              aria-label="Foto sebelumnya"
              onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-label="Foto berikutnya"
              onClick={() => onNavigate((activeIndex + 1) % items.length)}
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
