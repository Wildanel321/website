import { useState } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/profile';
import { navItems } from './Navbar';

export default function Footer() {
  const [logoSrc, setLogoSrc] = useState(siteConfig.logoUrl);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div style={{ display: 'grid', gap: '1rem', alignContent: 'start' }}>
            <Link to="/" className="brand-link" style={{ width: 'fit-content' }}>
              <span className="brand-logo-frame">
                <img
                  src={logoSrc}
                  alt={siteConfig.logoAlt}
                  width="36"
                  height="36"
                  loading="lazy"
                  onError={() => {
                    if (logoSrc !== siteConfig.externalLogoFallback) {
                      setLogoSrc(siteConfig.externalLogoFallback);
                    }
                  }}
                />
              </span>
              <span className="brand-text">
                <span className="brand-name">{siteConfig.name}</span>
                <span className="brand-sub">{siteConfig.category}</span>
              </span>
            </Link>
            <p style={{ color: '#c5ccc8', maxWidth: '42ch', fontSize: '0.92rem' }}>
              {siteConfig.tagline}. Informasi pada situs ini disiapkan sebagai sarana profil dan komunikasi awal
              bagi anggota maupun calon anggota.
            </p>
          </div>

          <div>
            <h2 className="footer-heading">Peta Halaman</h2>
            <ul className="footer-links" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div style={{ display: 'grid', gap: '0.8rem', alignContent: 'start' }}>
            <h2 className="footer-heading">Kantor & Informasi</h2>
            <p style={{ color: '#c5ccc8', fontSize: '0.9rem' }}>
              {siteConfig.contact.address || siteConfig.contact.addressPlaceholder}
            </p>
            <p style={{ color: '#c5ccc8', fontSize: '0.9rem' }}>
              Email: {siteConfig.contact.email || siteConfig.contact.emailPlaceholder}
            </p>
            <p style={{ color: '#c5ccc8', fontSize: '0.9rem' }}>
              WhatsApp: {siteConfig.contact.whatsappNumber || siteConfig.contact.whatsappDisplayPlaceholder}
            </p>
            <div style={{ paddingTop: '0.25rem' }}>
              <Link to="/kontak" className="text-link text-link-light">
                Buka Halaman Kontak
              </Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; {currentYear} {siteConfig.name}. Seluruh hak dilindungi.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem' }}>
            <Link to="/kebijakan-privasi" style={{ textDecoration: 'underline', textUnderlineOffset: '3px' }}>
              Kebijakan Privasi
            </Link>
            <Link to="/keanggotaan" style={{ textDecoration: 'underline', textUnderlineOffset: '3px' }}>
              Ketentuan Keanggotaan
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
