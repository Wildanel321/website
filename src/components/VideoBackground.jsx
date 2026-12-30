import { useEffect, useState } from 'react';
import { extractYouTubeVideoId, isVideoUrlUsable } from '../utils/contact';

/**
 * Latar video full-width untuk hero section.
 * - Mendukung embed YouTube (otomatis diputar berulang/loop) maupun file .mp4/.webm langsung.
 * - Menggunakan poster <img> dengan fetchpriority="high" (bukan lazy) sebagai visual utama & fallback.
 * - Tidak memuat video pada koneksi saveData/sangat lambat; poster ditampilkan sebagai gantinya.
 * - Sengaja tanpa tombol kontrol: video hanya diputar berulang sebagai latar dekoratif.
 */
export default function VideoBackground({ videoUrl, youtubeUrl, poster, posterAlt }) {
  const [allowVideo, setAllowVideo] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [hasError, setHasError] = useState(false);

  const youtubeId = extractYouTubeVideoId(youtubeUrl);
  const usableUrl = isVideoUrlUsable(videoUrl) ? videoUrl.trim() : '';
  const hasSource = Boolean(youtubeId || usableUrl);

  useEffect(() => {
    if (!hasSource) {
      setAllowVideo(false);
      return;
    }
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const isConstrained =
      connection && (connection.saveData || connection.effectiveType === '2g' || connection.effectiveType === 'slow-2g');
    setAllowVideo(!isConstrained);
    setHasError(false);
    setIsReady(false);
  }, [hasSource]);

  const showVideo = allowVideo && hasSource && !hasError;
  // Parameter loop=1 hanya mengulang video tunggal bila ID yang sama dimasukkan ke playlist.
  const youtubeSrc = youtubeId
    ? `https://www.youtube.com/embed/${youtubeId}?autoplay=1&mute=1&loop=1&playlist=${youtubeId}` +
      '&controls=0&modestbranding=1&playsinline=1&rel=0&disablekb=1&fs=0&iv_load_policy=3'
    : '';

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

      {showVideo && youtubeId && (
        <iframe
          className={`video-bg-iframe ${isReady ? 'is-visible' : ''}`}
          src={youtubeSrc}
          title="Video profil Koperasi Saafari Abadi"
          tabIndex={-1}
          allow="autoplay; encrypted-media; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          onLoad={() => setIsReady(true)}
        />
      )}

      {showVideo && !youtubeId && (
        <video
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
    </div>
  );
}
