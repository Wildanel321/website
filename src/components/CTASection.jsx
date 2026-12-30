import { Link } from 'react-router-dom';

export default function CTASection({
  eyebrow = 'Keanggotaan',
  title = 'Bergabung Bersama Koperasi Saafari Abadi',
  description = 'Konsultasikan syarat keanggotaan, dokumen yang diperlukan, dan jadwal layanan kantor bersama pengurus.',
  primaryLabel = 'Lihat Syarat Keanggotaan',
  primaryTo = '/keanggotaan',
  secondaryLabel = 'Hubungi Pengurus',
  secondaryTo = '/kontak',
}) {
  return (
    <section className="section cta-band">
      <div className="container">
        <div className="cta-layout">
          <div style={{ display: 'grid', gap: '0.75rem', maxWidth: '60ch' }}>
            <p className="eyebrow eyebrow-light">{eyebrow}</p>
            <h2>{title}</h2>
            <p style={{ color: 'var(--color-text-on-dark-muted)' }}>{description}</p>
          </div>
          <div className="cta-actions">
            <Link to={primaryTo} className="btn btn-gold">
              {primaryLabel}
            </Link>
            <Link to={secondaryTo} className="btn btn-outline-light">
              {secondaryLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
