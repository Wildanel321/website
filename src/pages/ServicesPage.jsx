import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import Breadcrumb from '../components/Breadcrumb';
import SectionTitle from '../components/SectionTitle';
import ServiceCard from '../components/ServiceCard';
import FAQAccordion from '../components/FAQAccordion';
import CTASection from '../components/CTASection';
import PageTransition from '../components/PageTransition';
import { loanProduct, savingsProducts, serviceFaqs } from '../data/services';
import { siteConfig } from '../data/profile';

export default function ServicesPage() {
  return (
    <PageTransition>
      <SEO
        title="Layanan Simpan Pinjam"
        description={`Informasi simpanan pokok, simpanan wajib, simpanan sukarela, pinjaman anggota, prosedur pengajuan, dan FAQ layanan ${siteConfig.name}.`}
        path="/layanan"
      />

      <section className="page-banner">
        <div className="container">
          <Breadcrumb items={[{ label: 'Beranda', to: '/' }, { label: 'Layanan' }]} />
          <h1>Layanan Simpan Pinjam</h1>
          <p className="page-banner-lead">
            Gambaran produk simpanan dan fasilitas pinjaman anggota. Seluruh nominal, tarif jasa, tenor, dan biaya
            resmi hanya ditampilkan setelah ketetapan tertulis disahkan.
          </p>
        </div>
      </section>

      {/* Produk Simpanan */}
      <section className="section surface-light">
        <div className="container">
          <SectionTitle
            eyebrow="Simpanan"
            title="Jenis Simpanan Anggota"
            lead="Tiga instrumen simpanan yang menyusun permodalan bersama serta fasilitas tabungan anggota."
          />

          <div className="services-asymmetric">
            <ServiceCard product={savingsProducts[0]} />
            <div className="service-stack">
              {savingsProducts.slice(1).map((product) => (
                <ServiceCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pinjaman Anggota */}
      <section className="section surface-alt">
        <div className="container">
          <div className="split-grid">
            <div style={{ display: 'grid', gap: '1.25rem' }}>
              <SectionTitle
                eyebrow={`Produk ${loanProduct.code}`}
                title={loanProduct.name}
                lead={loanProduct.summary}
              />
              <table className="ledger-table">
                <tbody>
                  {loanProduct.terms.map((term) => (
                    <tr key={term.label}>
                      <th scope="row">{term.label}</th>
                      <td>{term.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div style={{ paddingTop: '0.5rem' }}>
                <Link to="/kontak" className="btn btn-primary">
                  Tanyakan Ketentuan Resmi
                </Link>
              </div>
            </div>

            <div style={{ display: 'grid', gap: '1.5rem' }}>
              <figure className="editorial-frame" style={{ margin: 0 }}>
                <img
                  src={siteConfig.editorialImages.services}
                  alt={siteConfig.editorialImages.servicesAlt}
                  width="800"
                  height="600"
                  loading="lazy"
                />
                <figcaption className="editorial-caption">
                  Ilustrasi administrasi simpan pinjam. Bukan foto dokumen transaksi resmi.
                </figcaption>
              </figure>

              <div
                style={{
                  background: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  padding: '1.5rem',
                  display: 'grid',
                  gap: '0.8rem',
                }}
              >
                <h3 style={{ fontSize: '1.25rem' }}>Persyaratan Pengajuan</h3>
                <ul style={{ paddingLeft: '1.15rem', display: 'grid', gap: '0.5rem', color: 'var(--color-text-muted)', fontSize: '0.94rem' }}>
                  {loanProduct.requirements.map((req) => (
                    <li key={req}>{req}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Alur Pengajuan */}
      <section className="section surface-light">
        <div className="container">
          <SectionTitle
            eyebrow="Prosedur"
            title="Tahapan Pengajuan Pinjaman Anggota"
            lead="Setiap pengajuan melalui pemeriksaan administratif dan akad tertulis bersama pengurus."
          />
          <div className="numbered-list">
            {loanProduct.applicationSteps.map((step) => (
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

      {/* FAQ */}
      <section className="section surface-alt">
        <div className="container-narrow">
          <SectionTitle
            eyebrow="Tanya Jawab"
            title="Pertanyaan Umum Layanan"
            lead="Jawaban mengenai mekanisme layanan simpan pinjam dan cara memperoleh informasi resmi."
          />
          <FAQAccordion items={serviceFaqs} />
        </div>
      </section>

      <CTASection
        title="Siap Konsultasi Kebutuhan Simpan Pinjam?"
        description="Hubungi pengurus untuk memperoleh dokumen ketentuan produk yang paling mutakhir."
        primaryLabel="Buka Halaman Kontak"
        primaryTo="/kontak"
        secondaryLabel="Syarat Keanggotaan"
        secondaryTo="/keanggotaan"
      />
    </PageTransition>
  );
}
