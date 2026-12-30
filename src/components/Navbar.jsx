import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../data/profile';
import { useScrollPosition } from '../hooks/useScrollPosition';

export const navItems = [
  { to: '/', label: 'Beranda' },
  { to: '/tentang-kami', label: 'Tentang Kami' },
  { to: '/layanan', label: 'Layanan' },
  { to: '/keanggotaan', label: 'Keanggotaan' },
  { to: '/pengurus', label: 'Pengurus' },
  { to: '/berita', label: 'Berita' },
  { to: '/galeri', label: 'Galeri' },
  { to: '/kontak', label: 'Kontak' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoSrc, setLogoSrc] = useState(siteConfig.logoUrl);
  const scrollY = useScrollPosition();
  const location = useLocation();

  const isHome = location.pathname === '/';
  const isSolid = !isHome || scrollY > 40 || mobileOpen;

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header className={`site-header ${isSolid ? 'is-solid' : 'is-transparent'}`}>
        <div className="container nav-inner">
          <Link to="/" className="brand-link" aria-label={`Beranda ${siteConfig.name}`}>
            <span className="brand-logo-frame">
              <img
                src={logoSrc}
                alt={siteConfig.logoAlt}
                width="36"
                height="36"
                onError={() => {
                  if (logoSrc !== siteConfig.externalLogoFallback) {
                    setLogoSrc(siteConfig.externalLogoFallback);
                  }
                }}
              />
            </span>
            <span className="brand-text">
              <span className="brand-name">{siteConfig.shortName}</span>
              <span className="brand-sub">Koperasi Simpan Pinjam</span>
            </span>
          </Link>

          <nav className="nav-desktop" aria-label="Navigasi utama">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            className="nav-toggle"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            <span>Menu</span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="mobile-menu-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <motion.aside
              id="mobile-navigation"
              className="mobile-menu-panel"
              role="dialog"
              aria-modal="true"
              aria-label="Menu navigasi mobile"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mobile-menu-header">
                <span className="brand-name">{siteConfig.name}</span>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Tutup menu navigasi"
                  onClick={() => setMobileOpen(false)}
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>
              <nav aria-label="Navigasi mobile">
                <ul className="mobile-menu-list">
                  {navItems.map((item) => (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        end={item.to === '/'}
                        className={({ isActive }) => `mobile-menu-link ${isActive ? 'is-active' : ''}`}
                        onClick={() => setMobileOpen(false)}
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </nav>
              <div style={{ marginTop: 'auto', paddingTop: '1.5rem' }}>
                <Link
                  to="/keanggotaan"
                  className="btn btn-gold"
                  style={{ width: '100%' }}
                  onClick={() => setMobileOpen(false)}
                >
                  Informasi Pendaftaran
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
