import SEO from '../components/SEO';
import Breadcrumb from '../components/Breadcrumb';
import SectionTitle from '../components/SectionTitle';
import ManagementCard from '../components/ManagementCard';
import CTASection from '../components/CTASection';
import PageTransition from '../components/PageTransition';
import { managementData } from '../data/management';
import { siteConfig } from '../data/profile';

export default function ManagementPage() {
  return (
    <PageTransition>
      <SEO
        title="Pengurus & Pengawas"
        description={`Struktur kepengurusan dan pengawas ${siteConfig.name}.`}
        path="/pengurus"
      />

      <section className="page-banner">
        <div className="container">
          <Breadcrumb items={[{ label: 'Beranda', to: '/' }, { label: 'Pengurus' }]} />
          <h1>Pengurus & Pengawas</h1>
          <p className="page-banner-lead">
            Susunan jabatan kepengurusan dan badan pengawas {siteConfig.name}. Masa bakti:{' '}
            {managementData.periodLabel}.
          </p>
        </div>
      </section>

      <section className="section surface-light">
        <div className="container">
          <SectionTitle
            eyebrow="Pengurus"
            title="Susunan Pengurus Koperasi"
            lead="Nama dan foto resmi belum ditampilkan sampai berkas pengesahan diterima. Pembaruan dilakukan di src/data/management.js."
          />

          <div className="grid-2" style={{ gap: 'var(--space-5)' }}>
            {managementData.executives.map((person) => (
              <ManagementCard key={person.id} person={person} />
            ))}
          </div>
        </div>
      </section>

      <div className="container">
        <div className="motif-rule" aria-hidden="true" />
      </div>

      <section className="section surface-light">
        <div className="container">
          <SectionTitle
            eyebrow="Pengawas"
            title="Badan Pengawas"
            lead="Bertanggung jawab melaksanakan pengawasan tata kelola serta menyampaikan laporan langsung kepada Rapat Anggota."
          />

          <div className="grid-2" style={{ gap: 'var(--space-5)' }}>
            {managementData.supervisors.map((person) => (
              <ManagementCard key={person.id} person={person} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Komunikasi"
        title="Perlu Berkoordinasi dengan Pengurus?"
        description="Gunakan saluran resmi pada halaman Kontak untuk mengajukan pertanyaan terkait organisasi atau layanan."
        primaryLabel="Hubungi Pengurus"
        primaryTo="/kontak"
        secondaryLabel="Lihat Profil Koperasi"
        secondaryTo="/tentang-kami"
      />
    </PageTransition>
  );
}
