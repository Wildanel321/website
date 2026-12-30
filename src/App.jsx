import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig } from 'framer-motion';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import MembershipPage from './pages/MembershipPage';
import ManagementPage from './pages/ManagementPage';
import NewsPage from './pages/NewsPage';
import NewsDetailPage from './pages/NewsDetailPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <HelmetProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/tentang-kami" element={<AboutPage />} />
              <Route path="/layanan" element={<ServicesPage />} />
              <Route path="/keanggotaan" element={<MembershipPage />} />
              <Route path="/pengurus" element={<ManagementPage />} />
              <Route path="/berita" element={<NewsPage />} />
              <Route path="/berita/:slug" element={<NewsDetailPage />} />
              <Route path="/galeri" element={<GalleryPage />} />
              <Route path="/kontak" element={<ContactPage />} />
              <Route path="/kebijakan-privasi" element={<PrivacyPolicyPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </MotionConfig>
    </HelmetProvider>
  );
}
