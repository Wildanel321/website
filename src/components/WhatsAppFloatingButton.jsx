import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/contact';
import ConfigNoticeModal from './ConfigNoticeModal';

export default function WhatsAppFloatingButton() {
  const [noticeOpen, setNoticeOpen] = useState(false);
  const waUrl = buildWhatsAppUrl();

  return (
    <>
      {waUrl ? (
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="wa-float"
          aria-label="Hubungi Koperasi Saafari Abadi melalui WhatsApp"
        >
          <MessageCircle size={18} aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      ) : (
        <button
          type="button"
          className="wa-float"
          onClick={() => setNoticeOpen(true)}
          aria-label="Informasi saluran WhatsApp Koperasi Saafari Abadi"
        >
          <MessageCircle size={18} aria-hidden="true" />
          <span>WhatsApp</span>
        </button>
      )}

      <ConfigNoticeModal
        isOpen={noticeOpen}
        title="Nomor WhatsApp Belum Dikonfigurasi"
        message="Nomor WhatsApp resmi Koperasi Saafari Abadi belum diisi. Pengelola dapat menambahkan nomor format internasional (contoh: 6281234567890) pada file src/data/profile.js."
        onClose={() => setNoticeOpen(false)}
      />
    </>
  );
}
