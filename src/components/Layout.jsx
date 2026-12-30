import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppFloatingButton from './WhatsAppFloatingButton';
import ScrollToTop from './ScrollToTop';

export default function Layout({ children }) {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Lewati ke konten utama
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <div className="floating-stack" aria-label="Tindakan cepat">
        <ScrollToTop />
        <WhatsAppFloatingButton />
      </div>
    </>
  );
}
