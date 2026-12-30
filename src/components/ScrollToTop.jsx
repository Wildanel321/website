import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { useScrollPosition } from '../hooks/useScrollPosition';

export default function ScrollToTop() {
  const { pathname } = useLocation();
  const scrollY = useScrollPosition();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  if (scrollY < 420) {
    return null;
  }

  return (
    <button
      type="button"
      className="scroll-top-btn"
      aria-label="Kembali ke bagian atas halaman"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <ArrowUp size={18} aria-hidden="true" />
    </button>
  );
}
