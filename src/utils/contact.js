import { siteConfig } from '../data/profile';

/**
 * Menghasilkan URL WhatsApp valid hanya bila nomor sudah dikonfigurasi di src/data/profile.js.
 * Mengembalikan null bila masih kosong atau berupa placeholder.
 */
export function buildWhatsAppUrl(message = siteConfig.contact.whatsappDefaultMessage) {
  const digits = (siteConfig.contact.whatsappNumber || '').replace(/\D/g, '');
  if (!digits || digits.length < 8) {
    return null;
  }
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${encoded}`;
}

/**
 * Menghasilkan URL mailto valid hanya bila email resmi sudah dikonfigurasi.
 */
export function buildMailtoUrl({ subject = '', body = '' } = {}) {
  const email = (siteConfig.contact.email || '').trim();
  if (!email || !email.includes('@')) {
    return null;
  }
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString();
  return query ? `mailto:${email}?${query}` : `mailto:${email}`;
}

export function isValidEmailFormat(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

/**
 * Mengambil ID video dari URL YouTube (youtu.be/, watch?v=, embed/, shorts/).
 * Mengembalikan null bila bukan URL YouTube yang valid.
 */
export function extractYouTubeVideoId(url) {
  if (!url || typeof url !== 'string') return null;
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?[^#]*v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/i,
  );
  return match ? match[1] : null;
}

export function isVideoUrlUsable(url) {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  // Tolak URL halaman tontonan YouTube karena bukan sumber video langsung.
  if (/youtube\.com\/watch|youtu\.be\//i.test(trimmed)) return false;
  return /^https?:\/\//i.test(trimmed) || trimmed.startsWith('/');
}
