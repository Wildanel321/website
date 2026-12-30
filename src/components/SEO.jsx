import { Helmet } from 'react-helmet-async';
import { siteConfig } from '../data/profile';

export default function SEO({ title, description, path = '/', image }) {
  const pageTitle = title ? `${title} | ${siteConfig.name}` : `${siteConfig.name} | ${siteConfig.category}`;
  const pageDescription =
    description ||
    `${siteConfig.name}: ${siteConfig.tagline}. Informasi profil, layanan simpan pinjam, keanggotaan, pengurus, berita, dan kontak.`;
  const canonicalUrl = `${siteConfig.siteUrl.replace(/\/$/, '')}${path}`;
  const ogImage = image || `${siteConfig.siteUrl.replace(/\/$/, '')}${siteConfig.hero.poster}`;

  return (
    <Helmet>
      <html lang="id" />
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <link rel="canonical" href={canonicalUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="id_ID" />
      <meta property="og:site_name" content={siteConfig.name} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={ogImage} />
    </Helmet>
  );
}
