import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import Breadcrumb from '../components/Breadcrumb';
import SectionTitle from '../components/SectionTitle';
import CTASection from '../components/CTASection';
import PageTransition from '../components/PageTransition';
import { membershipData } from '../data/membership';
import { siteConfig } from '../data/profile';

export default function MembershipPage() {
  return (
    <PageTransition>
      <SEO
        title="Keanggotaan"
        description={`Syarat, manfaat, kewajiban, prosedur pendaftaran, dan dokumen keanggotaan ${siteConfig.name}.`}
        path="/keanggotaan"
      />

      <section className="page-banner">
        <div className="container">
          <Breadcrumb items={[{ label: 'Beranda', to: '/' }, { label: 'Keanggotaan' }]} />
          <h1>Keanggotaan</h1>
          <p className="page-banner-lead">{membershipData.intro}</p>
        </div>
      </section>

      {/* Syarat & Dokumen */}
      <section className="section surface-light">
        <div className="container">
          <div className="grid-2" style={{ gap: 'clamp(2rem, 4vw, 3.5rem)' }}>
            <div style={{ display: 'grid', gap: '1.1rem', alignContent: 'start' }}>
              <SectionTitle
                eyebrow="Persyaratan"
                title="Syarat Menjadi Anggota"
                lead="Seluruh persyaratan khusus mengikuti ketetapan Anggaran Dasar dan Anggaran Rumah Tangga."
              />
              <ul style={{ paddingLeft: '1.25rem', display: 'grid', gap: '0.65rem', color: 'var(--color-text)' }}>
                {membershipData.requirements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div
              style={{
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border-strong)',
                padding: 'clamp(1.5rem, 3.5vw, 2.25rem)',
                display: 'grid',
                gap: '1rem',
                alignContent: 'start',
              }}
            >
              <p className="eyebrow">Kelengkapan Berkas</p>
              <h2 style={{ fontSize: '1.65rem' }}>Dokumen yang Diperlukan</h2>
              <ul style={{ paddingLeft: '1.25rem', display: 'grid', gap: '0.6rem', color: 'var(--color-text-muted)' }}>
                {membershipData.documents.map((doc) => (
                  <li key={doc}>{doc}</li>
                ))}
              </ul>
              <div style={{ paddingTop: '0.75rem' }}>
                <Link to="/kontak" className="btn btn-primary">
                  Konfirmasi Pendaftaran via Kontak
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Manfaat & Kewajiban */}
      <section className="section surface-alt">
        <div className="container">
          <div className="grid-2" style={{ gap: 'clamp(2rem, 4vw, 3.5rem)' }}>
            <div style={{ display: 'grid', gap: '1.25rem', alignContent: 'start' }}>
              <p className="eyebrow">Hak Anggota</p>
              <h2 style={{ fontSize: 'clamp(1.65rem, 2.8vw, 2.25rem)' }}>Manfaat Keanggotaan</h2>
              <div style={{ display: 'grid', gap: '1rem' }}>
                {membershipData.benefits.map((benefit) => (
                  <article
                    key={benefit.title}
                    style={{
                      background: 'var(--color-surface)',
                      border: '1px solid var(--color-border)',
                      padding: '1.3rem',
                      display: 'grid',
                      gap: '0.35rem',
                    }}
                  >
                    <h3 style={{ fontSize: '1.15rem' }}>{benefit.title}</h3>
                    <p style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)' }}>{benefit.description}</p>
                  </article>
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gap: '1.25rem', alignContent: 'start' }}>
              <p className="eyebrow">Tanggung Jawab</p>
              <h2 style={{ fontSize: 'clamp(1.65rem, 2.8vw, 2.25rem)' }}>Kewajiban Anggota</h2>
              <ol style={{ listStyle: 'none', borderTop: '1px solid var(--color-border-strong)' }}>
                {membershipData.obligations.map((obligation, idx) => (
                  <li
                    key={obligation}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'auto 1fr',
                      gap: '1rem',
                      paddingBlock: '1.15rem',
                      borderBottom: '1px solid var(--color-border)',
                    }}
                  >
                    <span className="item-index">0{idx + 1}</span>
                    <span>{obligation}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Prosedur Pendaftaran */}
      <section className="section surface-light">
        <div className="container">
          <SectionTitle
            eyebrow="Alur Pendaftaran"
            title="Prosedur Bergabung sebagai Anggota"
            lead="Pendaftaran dilaksanakan langsung melalui komunikasi dan verifikasi pengurus."
          />
          <div className="numbered-list">
            {membershipData.registrationSteps.map((step) => (
              <div key={step.step} className="numbered-list-item">
                <span className="item-index">{step.step}</span>
                <div style={{ display: 'grid', gap: '0.35rem' }}>
                  <h3 style={{ fontSize: '1.2rem' }}>{step.title}</h3>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '0.94rem' }}>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Kontak Pendaftaran"
        title="Ingin Mendapatkan Formulir Pendaftaran?"
        description={`Kontak resmi: ${siteConfig.contact.whatsappNumber || siteConfig.contact.whatsappDisplayPlaceholder} | ${siteConfig.contact.email || siteConfig.contact.emailPlaceholder}.`}
        primaryLabel="Buka Halaman Kontak"
        primaryTo="/kontak"
        secondaryLabel="Pelajari Layanan"
        secondaryTo="/layanan"
      />
    </PageTransition>
  );
}
