import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import VideoBackground from './VideoBackground';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

export default function Hero({ hero }) {
  const reducedMotion = usePrefersReducedMotion();

  const initial = reducedMotion ? false : { opacity: 0, y: 18 };
  const animate = { opacity: 1, y: 0 };

  return (
    <section className="hero" aria-label="Pengantar Koperasi Saafari Abadi">
      <VideoBackground
        videoUrl={hero.videoUrl}
        youtubeUrl={hero.youtubeUrl}
        poster={hero.poster}
        posterAlt={hero.posterAlt}
      />

      <div className="container">
        <motion.div
          className="hero-content"
          initial={initial}
          animate={animate}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow eyebrow-light">Koperasi Simpan Pinjam</p>
          <h1 className="hero-title">{hero.title}</h1>
          <p className="hero-subtitle">{hero.subtitle}</p>
          <p className="hero-description">{hero.description}</p>

          <div className="hero-actions">
            <Link to="/keanggotaan" className="btn btn-gold">
              Pelajari Syarat Keanggotaan
            </Link>
            <Link to="/layanan" className="btn btn-outline-light">
              Lihat Layanan Simpan Pinjam
            </Link>
          </div>

          <div className="hero-meta-strip">
            <span>Berlandaskan Asas Kekeluargaan</span>
            <span>Rapat Anggota sebagai Pemegang Kekuasaan Tertinggi</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
