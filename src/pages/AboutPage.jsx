import SEO from '../components/SEO';
import Breadcrumb from '../components/Breadcrumb';
import SectionTitle from '../components/SectionTitle';
import CTASection from '../components/CTASection';
import PageTransition from '../components/PageTransition';
import { siteConfig } from '../data/profile';

export default function AboutPage() {
  const { about } = siteConfig;

  return (
    <PageTransition>
      <SEO
        title="Tentang Kami"
        description={`Profil, sejarah, visi, misi, nilai, prinsip koperasi, dan identitas kelembagaan ${siteConfig.name}.`}
        path="/tentang-kami"
      />

      <section className="page-banner">
        <div className="container">
          <Breadcrumb items={[{ label: 'Beranda', to: '/' }, { label: 'Tentang Kami' }]} />
          <h1>Tentang {siteConfig.name}</h1>
          <p className="page-banner-lead">{about.summary}</p>
        </div>
      </section>

      {/* Identitas Organisasi */}
      <section className="section surface-light">
        <div className="container">
          <div className="split-grid">
            <div style={{ display: 'grid', gap: '1.25rem' }}>
              <SectionTitle
                eyebrow="Identitas Organisasi"
                title="Ringkasan Kelembagaan"
                lead="Data legalitas resmi akan ditampilkan setelah salinan akta pendirian dan Nomor Induk Koperasi diverifikasi."
              />
              <table className="ledger-table">
                <tbody>
                  {about.identityFacts.map((fact) => (
                    <tr key={fact.label}>
                      <th scope="row">{fact.label}</th>
                      <td>{fact.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <figure className="editorial-frame" style={{ margin: 0 }}>
              <img
                src={siteConfig.editorialImages.interior}
                alt={siteConfig.editorialImages.interiorAlt}
                width="800"
                height="600"
                loading="lazy"
              />
              <figcaption className="editorial-caption">
                Ilustrasi arsitektural ruang pelayanan koperasi. Dokumentasi resmi kantor menyusul.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Sejarah */}
      <section className="section surface-alt">
        <div className="container">
          <SectionTitle
            eyebrow="Perjalanan"
            title="Sejarah Singkat Organisasi"
            lead="Kronologi lengkap dapat diperbarui melalui file konfigurasi src/data/profile.js."
          />
          <div className="grid-3">
            {about.history.map((item) => (
              <article
                key={item.period}
                style={{
                  background: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  padding: '1.75rem',
                  display: 'grid',
                  gap: '0.65rem',
                  alignContent: 'start',
                }}
              >
                <span className="eyebrow" style={{ gap: '0.5rem' }}>
                  {item.period}
                </span>
                <h3 style={{ fontSize: '1.3rem' }}>{item.title}</h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.93rem' }}>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="section surface-dark">
        <div className="container">
          <div className="split-grid">
            <div style={{ display: 'grid', gap: '1rem' }}>
              <p className="eyebrow eyebrow-light">Visi</p>
              <h2 style={{ fontSize: 'clamp(1.7rem, 3vw, 2.45rem)', fontStyle: 'italic' }}>{about.vision}</h2>
            </div>

            <div style={{ display: 'grid', gap: '1rem' }}>
              <p className="eyebrow eyebrow-light">Misi</p>
              <ol style={{ listStyle: 'none', display: 'grid', gap: '0.95rem' }}>
                {about.missions.map((mission, idx) => (
                  <li
                    key={mission}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'auto 1fr',
                      gap: '1rem',
                      paddingBottom: '0.95rem',
                      borderBottom: '1px solid var(--color-border-on-dark)',
                    }}
                  >
                    <span style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-secondary)', fontSize: '1.15rem' }}>
                      0{idx + 1}
                    </span>
                    <span style={{ color: 'var(--color-surface)' }}>{mission}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Nilai & Prinsip */}
      <section className="section surface-light">
        <div className="container">
          <SectionTitle
            eyebrow="Nilai Inti"
            title="Budaya Kerja Koperasi"
          />
          <div className="numbered-list">
            {about.values.map((val) => (
              <div key={val.code} className="numbered-list-item">
                <span className="item-index">{val.code}</span>
                <div style={{ display: 'grid', gap: '0.35rem' }}>
                  <h3 style={{ fontSize: '1.25rem' }}>{val.title}</h3>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '0.94rem' }}>{val.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 'clamp(3rem, 6vw, 4.5rem)' }}>
            <SectionTitle
              eyebrow="Landasan"
              title="Prinsip Koperasi Indonesia"
              lead="Acuan universal pengelolaan koperasi yang dijalankan secara konsisten."
            />
            <div className="grid-2" style={{ gap: '0.85rem 2.5rem' }}>
              {about.principles.map((principle, idx) => (
                <div
                  key={principle}
                  style={{
                    display: 'flex',
                    gap: '0.85rem',
                    paddingBlock: '0.75rem',
                    borderBottom: '1px solid var(--color-border)',
                  }}
                >
                  <span style={{ fontWeight: 600, color: 'var(--color-gold-text)', minWidth: '1.6rem' }}>
                    {idx + 1}.
                  </span>
                  <span>{principle}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sambutan Ketua */}
      <section className="section surface-alt">
        <div className="container-narrow">
          <div
            style={{
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border-strong)',
              padding: 'clamp(1.75rem, 4vw, 3rem)',
              display: 'grid',
              gap: '1.25rem',
            }}
          >
            <p className="eyebrow">Pengantar Ketua</p>
            <blockquote
              style={{
                margin: 0,
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(1.2rem, 2vw, 1.55rem)',
                fontStyle: 'italic',
                color: 'var(--color-primary)',
                lineHeight: 1.5,
              }}
            >
              "{about.chairmanMessage.quote}"
            </blockquote>
            <div className="motif-rule" aria-hidden="true" />
            <div>
              <p style={{ fontWeight: 600, color: 'var(--color-primary)' }}>{about.chairmanMessage.name}</p>
              <p style={{ fontSize: '0.88rem', color: 'var(--color-text-muted)' }}>{about.chairmanMessage.role}</p>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </PageTransition>
  );
}
