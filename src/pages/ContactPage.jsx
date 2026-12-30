import { useState } from 'react';
import { Clock, Mail, MapPin, MessageCircle } from 'lucide-react';
import SEO from '../components/SEO';
import Breadcrumb from '../components/Breadcrumb';
import PageTransition from '../components/PageTransition';
import { siteConfig } from '../data/profile';
import { buildMailtoUrl, buildWhatsAppUrl, isValidEmailFormat } from '../utils/contact';

const initialForm = {
  fullName: '',
  email: '',
  topic: 'Informasi Keanggotaan',
  message: '',
};

export default function ContactPage() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState(null);

  const waDirectUrl = buildWhatsAppUrl();
  const mailDirectUrl = buildMailtoUrl({ subject: `Pertanyaan untuk ${siteConfig.name}` });

  const validate = () => {
    const nextErrors = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Mohon isi nama lengkap Anda (minimal 2 karakter).';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Mohon isi alamat email untuk keperluan balasan.';
    } else if (!isValidEmailFormat(form.email)) {
      nextErrors.email = 'Format alamat email belum valid.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Mohon tuliskan pesan minimal 10 karakter.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const formatMessageBody = () =>
    [
      `Halo Pengurus ${siteConfig.name},`,
      '',
      `Nama: ${form.fullName.trim()}`,
      `Email: ${form.email.trim()}`,
      `Topik: ${form.topic}`,
      '',
      'Pesan:',
      form.message.trim(),
    ].join('\n');

  const handleChannelSubmit = (channel) => {
    setFeedback(null);
    if (!validate()) {
      setFeedback({
        type: 'error',
        text: 'Mohon periksa kembali kolom formulir yang ditandai sebelum melanjutkan.',
      });
      return;
    }

    const body = formatMessageBody();

    if (channel === 'whatsapp') {
      const targetUrl = buildWhatsAppUrl(body);
      if (!targetUrl) {
        setFeedback({
          type: 'info',
          text: 'Validasi formulir berhasil, namun nomor WhatsApp resmi belum dikonfigurasi pada src/data/profile.js sehingga pesan belum dapat diteruskan.',
        });
        return;
      }
      window.open(targetUrl, '_blank', 'noopener,noreferrer');
      setFeedback({
        type: 'info',
        text: 'Formulir siap diteruskan ke WhatsApp. Pesan baru terkirim setelah Anda menekan tombol kirim di aplikasi WhatsApp.',
      });
      return;
    }

    const mailUrl = buildMailtoUrl({
      subject: `[${form.topic}] ${form.fullName.trim()}`,
      body,
    });
    if (!mailUrl) {
      setFeedback({
        type: 'info',
        text: 'Validasi formulir berhasil, namun alamat email resmi belum dikonfigurasi pada src/data/profile.js sehingga aplikasi email belum dapat dibuka.',
      });
      return;
    }
    window.location.href = mailUrl;
    setFeedback({
      type: 'info',
      text: 'Membuka aplikasi email perangkat Anda. Pesan baru terkirim setelah Anda menekan kirim di aplikasi email tersebut.',
    });
  };

  return (
    <PageTransition>
      <SEO
        title="Kontak"
        description={`Alamat kantor, jadwal operasional, WhatsApp, email, peta lokasi, dan formulir komunikasi awal ${siteConfig.name}.`}
        path="/kontak"
      />

      <section className="page-banner">
        <div className="container">
          <Breadcrumb items={[{ label: 'Beranda', to: '/' }, { label: 'Kontak' }]} />
          <h1>Kontak & Layanan Informasi</h1>
          <p className="page-banner-lead">
            Sampaikan pertanyaan seputar keanggotaan atau layanan simpan pinjam. Website ini tidak menyimpan data
            formulir di server; pesan diteruskan langsung melalui aplikasi WhatsApp atau email Anda.
          </p>
        </div>
      </section>

      <section className="section surface-light">
        <div className="container">
          <div className="split-grid" style={{ alignItems: 'start' }}>
            {/* Informasi Kontak */}
            <div style={{ display: 'grid', gap: '1.75rem' }}>
              <div style={{ display: 'grid', gap: '0.6rem' }}>
                <p className="eyebrow">Saluran Resmi</p>
                <h2 style={{ fontSize: 'clamp(1.65rem, 2.8vw, 2.25rem)' }}>Informasi Kantor</h2>
              </div>

              <div style={{ display: 'grid', gap: '1.35rem', borderTop: '1px solid var(--color-border-strong)', paddingTop: '1.35rem' }}>
                <div style={{ display: 'flex', gap: '0.9rem', alignItems: 'flex-start' }}>
                  <MapPin size={20} style={{ color: 'var(--color-gold-text)', flexShrink: 0, marginTop: '0.2rem' }} aria-hidden="true" />
                  <div>
                    <h3 style={{ fontSize: '1.05rem', fontFamily: 'var(--font-body)' }}>Alamat Kantor</h3>
                    <p style={{ color: 'var(--color-text-muted)', marginTop: '0.2rem' }}>
                      {siteConfig.contact.address || siteConfig.contact.addressPlaceholder}
                    </p>
                    {siteConfig.contact.mapsExternalUrl && (
                      <a
                        href={siteConfig.contact.mapsExternalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-link"
                        style={{ marginTop: '0.25rem' }}
                      >
                        Buka di Google Maps
                      </a>
                    )}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.9rem', alignItems: 'flex-start' }}>
                  <MessageCircle size={20} style={{ color: 'var(--color-gold-text)', flexShrink: 0, marginTop: '0.2rem' }} aria-hidden="true" />
                  <div>
                    <h3 style={{ fontSize: '1.05rem', fontFamily: 'var(--font-body)' }}>WhatsApp Resmi</h3>
                    {waDirectUrl ? (
                      <a href={waDirectUrl} target="_blank" rel="noopener noreferrer" className="text-link">
                        +{siteConfig.contact.whatsappNumber}
                      </a>
                    ) : (
                      <p style={{ color: 'var(--color-text-muted)', marginTop: '0.2rem' }}>
                        {siteConfig.contact.whatsappDisplayPlaceholder}
                      </p>
                    )}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.9rem', alignItems: 'flex-start' }}>
                  <Mail size={20} style={{ color: 'var(--color-gold-text)', flexShrink: 0, marginTop: '0.2rem' }} aria-hidden="true" />
                  <div>
                    <h3 style={{ fontSize: '1.05rem', fontFamily: 'var(--font-body)' }}>Email Resmi</h3>
                    {mailDirectUrl ? (
                      <a href={mailDirectUrl} className="text-link">
                        {siteConfig.contact.email}
                      </a>
                    ) : (
                      <p style={{ color: 'var(--color-text-muted)', marginTop: '0.2rem' }}>
                        {siteConfig.contact.emailPlaceholder}
                      </p>
                    )}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.9rem', alignItems: 'flex-start' }}>
                  <Clock size={20} style={{ color: 'var(--color-gold-text)', flexShrink: 0, marginTop: '0.2rem' }} aria-hidden="true" />
                  <div style={{ width: '100%' }}>
                    <h3 style={{ fontSize: '1.05rem', fontFamily: 'var(--font-body)' }}>Jam Operasional</h3>
                    <dl style={{ margin: '0.35rem 0 0', display: 'grid', gap: '0.35rem', fontSize: '0.92rem' }}>
                      {siteConfig.contact.officeHours.map((slot) => (
                        <div key={slot.day} style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem' }}>
                          <dt style={{ fontWeight: 500 }}>{slot.day}</dt>
                          <dd style={{ margin: 0, color: 'var(--color-text-muted)' }}>{slot.hours}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </div>

              {/* Google Maps Embed */}
              <div style={{ display: 'grid', gap: '0.6rem' }}>
                <h3 style={{ fontSize: '1.15rem' }}>Lokasi di Peta</h3>
                {siteConfig.contact.mapsEmbedUrl ? (
                  <div style={{ border: '1px solid var(--color-border-strong)', aspectRatio: '16 / 10', overflow: 'hidden' }}>
                    <iframe
                      title={`Peta lokasi ${siteConfig.name}`}
                      src={siteConfig.contact.mapsEmbedUrl}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div className="empty-state" style={{ aspectRatio: '16 / 9', alignContent: 'center' }}>
                    <MapPin size={26} aria-hidden="true" />
                    <p style={{ fontWeight: 600, color: 'var(--color-primary)' }}>
                      Embed Google Maps Belum Dikonfigurasi
                    </p>
                    <p style={{ fontSize: '0.88rem', maxWidth: '40ch' }}>
                      Tempel tautan embed resmi pada properti contact.mapsEmbedUrl di src/data/profile.js.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Formulir Kontak */}
            <div
              style={{
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border-strong)',
                padding: 'clamp(1.5rem, 3.5vw, 2.5rem)',
                display: 'grid',
                gap: '1.25rem',
              }}
            >
              <div style={{ display: 'grid', gap: '0.45rem' }}>
                <p className="eyebrow">Formulir Pesan</p>
                <h2 style={{ fontSize: '1.65rem' }}>Kirim Pertanyaan Awal</h2>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                  Pilih tujuan penerusan pesan melalui WhatsApp atau aplikasi email perangkat Anda.
                </p>
              </div>

              <form
                className="form-grid"
                noValidate
                onSubmit={(e) => {
                  e.preventDefault();
                  handleChannelSubmit('whatsapp');
                }}
              >
                <div className="form-field">
                  <label htmlFor="contact-name">Nama Lengkap</label>
                  <input
                    id="contact-name"
                    type="text"
                    className="form-input"
                    value={form.fullName}
                    placeholder="Nama Anda"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'error-name' : undefined}
                    onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
                  />
                  {errors.fullName && (
                    <span id="error-name" className="form-error" role="alert">
                      {errors.fullName}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email">Alamat Email</label>
                  <input
                    id="contact-email"
                    type="email"
                    className="form-input"
                    value={form.email}
                    placeholder="nama@email.com"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                  />
                  {errors.email && (
                    <span id="error-email" className="form-error" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-topic">Topik Pertanyaan</label>
                  <select
                    id="contact-topic"
                    className="form-select"
                    value={form.topic}
                    onChange={(e) => setForm((prev) => ({ ...prev, topic: e.target.value }))}
                  >
                    <option value="Informasi Keanggotaan">Informasi Keanggotaan</option>
                    <option value="Layanan Simpanan">Layanan Simpanan</option>
                    <option value="Pinjaman Anggota">Pinjaman Anggota</option>
                    <option value="Kerja Sama & Umum">Kerja Sama & Umum</option>
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message">Pesan</label>
                  <textarea
                    id="contact-message"
                    className="form-textarea"
                    value={form.message}
                    placeholder="Tuliskan pertanyaan Anda secara ringkas..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                    onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                  />
                  {errors.message && (
                    <span id="error-message" className="form-error" role="alert">
                      {errors.message}
                    </span>
                  )}
                </div>

                {feedback && (
                  <div
                    role="status"
                    className={`alert-box ${feedback.type === 'error' ? 'alert-box-error' : 'alert-box-info'}`}
                  >
                    <p>{feedback.text}</p>
                  </div>
                )}

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <button type="submit" className="btn btn-primary" style={{ flex: '1 1 180px' }}>
                    Lanjutkan ke WhatsApp
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-dark"
                    style={{ flex: '1 1 180px' }}
                    onClick={() => handleChannelSubmit('email')}
                  >
                    Buka di Aplikasi Email
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
