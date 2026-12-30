import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';
import { isVideoUrlUsable } from '../utils/contact';

/**
 * Latar video full-width untuk hero section.
 * - Menggunakan poster <img> dengan fetchpriority="high" (bukan lazy) sebagai visual utama & fallback.
 * - Tidak memuat video pada mode prefers-reduced-motion atau koneksi saveData/sangat lambat.
 * - Mendukung jeda/putar manual bagi pengguna (aksesibilitas WCAG untuk media bergerak > 5 detik).
 */
export default function VideoBackground({ videoUrl, poster, posterAlt }) {
  const videoRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [allowVideo, setAllowVideo] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const usableUrl = isVideoUrlUsable(videoUrl) ? videoUrl.trim() : '';

  useEffect(() => {
    if (!usableUrl || prefersReducedMotion) {
      setAllowVideo(false);
      return;
    }
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const isConstrained =
      connection && (connection.saveData || connection.effectiveType === '2g' || connection.effectiveType === 'slow-2g');
    setAllowVideo(!isConstrained);
    setHasError(false);
    setIsReady(false);
  }, [usableUrl, prefersReducedMotion]);

  const togglePlayback = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().then(() => setIsPaused(false)).catch(() => setHasError(true));
    } else {
      el.pause();
      setIsPaused(true);
    }
  };

  const showVideo = allowVideo && usableUrl && !hasError;

  return (
    <div className="video-bg-wrapper">
      <img
        src={poster}
        alt={posterAlt}
        className="video-bg-poster"
        width="1600"
        height="900"
        fetchpriority="high"
        decoding="sync"
      />

      {showVideo && (
        <video
          ref={videoRef}
          className={`video-bg-media ${isReady ? 'is-visible' : ''}`}
          src={usableUrl}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          controls={false}
          preload="metadata"
          aria-hidden="true"
          onCanPlay={() => setIsReady(true)}
          onError={() => {
            setHasError(true);
            setIsReady(false);
          }}
        />
      )}

      <div className="video-bg-overlay-emerald" aria-hidden="true" />
      <div className="video-bg-overlay-gradient" aria-hidden="true" />

      {showVideo && isReady && (
        <button
          type="button"
          className="video-control-btn"
          onClick={togglePlayback}
          aria-label={isPaused ? 'Putar ulang video latar' : 'Jeda video latar'}
        >
          {isPaused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
          <span>{isPaused ? 'Putar Video' : 'Jeda Video'}</span>
        </button>
      )}
    </div>
  );
}
