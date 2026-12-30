import { Link } from 'react-router-dom';

export default function ServiceCard({ product, showLink = false }) {
  const isFeatured = Boolean(product.featured);

  return (
    <article className={`service-card ${isFeatured ? 'is-featured' : ''}`}>
      <div>
        <span className="service-code">
          {product.code} / {product.category}
        </span>
        <h3>{product.name}</h3>
        <p
          style={{
            marginTop: '0.75rem',
            color: isFeatured ? 'var(--color-text-on-dark-muted)' : 'var(--color-text-muted)',
            fontSize: '0.94rem',
          }}
        >
          {product.summary}
        </p>
      </div>

      <div className="service-meta-list">
        <div className="service-meta-row">
          <span className="service-meta-label">Ketentuan Nominal</span>
          <span>{product.amountLabel}</span>
        </div>
        <div className="service-meta-row">
          <span className="service-meta-label">Frekuensi Setoran</span>
          <span>{product.frequencyLabel}</span>
        </div>
        <div className="service-meta-row">
          <span className="service-meta-label">Ketentuan Penarikan</span>
          <span>{product.withdrawalRule}</span>
        </div>
        {showLink && (
          <div style={{ paddingTop: '0.5rem' }}>
            <Link to="/layanan" className={`text-link ${isFeatured ? 'text-link-light' : ''}`}>
              Rincian Layanan Simpanan
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}
