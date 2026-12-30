import { useEffect } from 'react';
import { X } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ConfigNoticeModal({ isOpen, title, message, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="config-modal-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
          <h2 id="config-modal-title" style={{ fontSize: '1.35rem' }}>
            {title}
          </h2>
          <button type="button" className="icon-btn" aria-label="Tutup pemberitahuan" onClick={onClose}>
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.94rem' }}>{message}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', paddingTop: '0.25rem' }}>
          <Link to="/kontak" className="btn btn-primary" onClick={onClose}>
            Buka Halaman Kontak
          </Link>
          <button type="button" className="btn btn-outline-dark" onClick={onClose}>
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}
