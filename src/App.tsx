import { useState } from 'react';
import { BranchesSection } from './components/BranchesSection';
import { Navbar } from './components/Navbar';
import { PartnerInquiryModal } from './components/PartnerInquiryModal';
import { ResilientImage } from './components/ResilientImage';
import { ServicesSection } from './components/ServicesSection';
import {
  ANALYTICS_INDICATORS,
  CORE_VALUES,
  HERO_METRICS,
  IMAGES,
  OPERATION_FEATURES,
  STRATEGIC_PILLARS,
  WHY_CHOOSE_CARDS,
} from './data/simplySmartData';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalBranch, setModalBranch] = useState<string>('Chennai');

  const openPartnerModal = (branchName = 'Chennai') => {
    setModalBranch(branchName);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Navbar onPartnerClick={() => openPartnerModal('Chennai')} />

      <main id="top" className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-light-inverse-surface text-light-inverse-on-surface overflow-hidden">
          <ResilientImage
            src={IMAGES.heroFlame.localSrc}
            stitchSrc={IMAGES.heroFlame.stitchSrc}
            alt="Clean blue LPG gas burner flame representing household safety and operational reliability"
            className="absolute inset-0 w-full h-full object-cover object-center"
            isBackground
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-light-on-background/95 via-light-on-background/85 to-light-on-background/40"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-7xl mx-auto px-page-margin py-section lg:py-24">
            <div className="max-w-2xl flex flex-col gap-gutter-lg">
              <div className="inline-flex items-center gap-gutter-sm self-start px-3 py-1 rounded-full bg-light-primary text-light-on-primary">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  verified_user
                </span>
                <span className="font-label text-label-sm">
                  Tamil Nadu &amp; Puducherry LPG Service Partner
                </span>
              </div>

              <div className="flex flex-col gap-gutter-md">
                <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance">
                  Smart Solutions. Safer Homes. Better Service.
                </h1>
                <p className="font-body text-body-lg text-light-inverse-on-surface max-w-prose text-pretty">
                  Empowering LPG Safety, Customer Service &amp; Operational Excellence for gas
                  agencies across Tamil Nadu and Puducherry.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md sm:px-gutter-lg py-3 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg whitespace-nowrap shrink-0 hover:bg-light-secondary-container hover:text-light-on-secondary-container transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <span>Explore Our Services</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </a>

                <a
                  href="#branches"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded border border-light-inverse-on-surface/40 bg-light-inverse-surface/70 text-light-inverse-on-surface font-label text-label-lg whitespace-nowrap shrink-0 hover:bg-light-inverse-surface transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-primary"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    location_on
                  </span>
                  <span>View Branch Network</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Key Metrics Strip */}
        <section
          aria-label="Operational highlights"
          className="bg-light-surface-container-lowest border-b border-light-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-page-margin py-gutter-xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              {HERO_METRICS.map((metric) => (
                <div
                  key={metric.title}
                  className="flex items-center gap-gutter-md p-gutter-lg rounded-md bg-light-surface-container-low border border-light-outline-variant"
                >
                  <div
                    className={`w-12 h-12 rounded ${metric.accentBg} ${metric.accentText} flex items-center justify-center shrink-0`}
                  >
                    <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                      {metric.icon}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span
                      className={`font-metric text-metric-lg-mobile md:text-metric-lg ${metric.valueColor} tabular-nums`}
                    >
                      {metric.value}
                    </span>
                    <span className="font-title text-title-md text-light-on-surface">
                      {metric.title}
                    </span>
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      {metric.subtitle}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 1. About Us */}
        <section id="about" className="py-section bg-light-surface">
          <div className="max-w-7xl mx-auto px-page-margin">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
              <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
                <div className="flex flex-col gap-gutter-sm">
                  <span
                    role="status"
                    className="inline-flex items-center gap-gutter-xs px-3 py-1 rounded-full bg-light-surface-container text-light-primary font-label text-label-sm self-start"
                  >
                    <span>About Simply Smart</span>
                  </span>
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                    Dedicated Service Management for LPG Agencies
                  </h2>
                </div>

                <div className="flex flex-col gap-gutter-md max-w-prose">
                  <p className="font-body text-body-lg text-light-on-surface text-pretty">
                    Simply Smart Private Limited is a fast-growing service management company
                    specializing in LPG safety inspections, customer service operations, and
                    LPG-related solutions.
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Our primary focus is to support LPG gas agencies in managing mandatory safety
                    inspections, improving customer engagement, expanding service coverage, and
                    maintaining high standards of operational performance across Tamil Nadu and
                    Puducherry.
                  </p>
                </div>

                {/* 3 Core Values */}
                <div className="grid grid-cols-1 gap-gutter-sm pt-gutter-xs">
                  {CORE_VALUES.map((val) => (
                    <div
                      key={val.title}
                      className="p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex items-center gap-gutter-md"
                    >
                      <span
                        className={`material-symbols-outlined ${val.iconColor} text-[24px] shrink-0`}
                        aria-hidden="true"
                      >
                        {val.icon}
                      </span>
                      <span className="font-title text-title-md text-light-on-surface">
                        {val.title}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="font-title text-title-md text-light-primary">
                  Our mission is to make LPG services safer, smarter, and more accessible to every
                  household.
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest">
                  <ResilientImage
                    src={IMAGES.safetyInspection.localSrc}
                    stitchSrc={IMAGES.safetyInspection.stitchSrc}
                    alt="Trained Simply Smart field technician conducting a domestic LPG safety inspection"
                    className="w-full h-96 object-cover"
                    fallbackIcon="verified_user"
                    fallbackLabel="Domestic LPG Safety Inspection"
                  />
                  <div className="p-gutter-lg bg-light-surface-container-lowest border-t border-light-outline-variant flex items-center justify-between gap-gutter-md">
                    <div className="flex flex-col">
                      <span className="font-title text-title-md text-light-on-surface">
                        Supervised Field Workforce
                      </span>
                      <span className="font-body text-body-md text-light-on-surface-variant">
                        Trained personnel conducting systematic customer visits
                      </span>
                    </div>
                    <span
                      className="material-symbols-outlined text-light-primary text-[28px]"
                      aria-hidden="true"
                    >
                      verified
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Our Presence – Branches & Service Locations */}
        <BranchesSection onPartnerWithBranch={openPartnerModal} />

        {/* 3. Our Services (Interactive Tabs) */}
        <ServicesSection />

        {/* 4 & 5. Operational Strength & Performance Coverage */}
        <section
          id="operations"
          className="py-section bg-light-surface-container-low border-y border-light-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-page-margin">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
              <div className="lg:col-span-5">
                <div className="rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest">
                  <ResilientImage
                    src={IMAGES.operationsAnalytics.localSrc}
                    stitchSrc={IMAGES.operationsAnalytics.stitchSrc}
                    alt="Operations manager reviewing Simply Smart field team coverage and inspection reports"
                    className="w-full h-80 object-cover"
                    fallbackIcon="monitoring"
                    fallbackLabel="Field Operations & Reporting"
                  />
                  <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="font-title text-title-md text-light-on-surface">
                        Assigned List Coverage
                      </span>
                      <span
                        role="status"
                        className="inline-flex items-center gap-gutter-xs px-3 py-1 rounded-full bg-light-tertiary text-light-on-tertiary font-label text-label-sm tabular-nums shrink-0"
                      >
                        ~70% Target
                      </span>
                    </div>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      Target-based field operations, regular customer follow-ups, and consistent
                      service quality across all branches.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-sm text-light-primary uppercase">
                    Operational Strength &amp; Coverage
                  </span>
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                    Structured Supervision &amp; Measurable Field Discipline
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Our operational management team continuously monitors field activities through
                    structured reporting systems to maintain transparency, improve employee
                    efficiency, and deliver ~70% coverage of assigned customer lists.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  {OPERATION_FEATURES.map((feature) => (
                    <div
                      key={feature.title}
                      className="p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex items-center gap-gutter-sm"
                    >
                      <span
                        className="material-symbols-outlined text-light-primary text-[20px] shrink-0"
                        aria-hidden="true"
                      >
                        {feature.icon}
                      </span>
                      <span className="font-title text-title-md text-light-on-surface">
                        {feature.title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Technology & Performance Analytics */}
        <section id="analytics" className="py-section bg-light-surface">
          <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="font-label text-label-sm text-light-primary uppercase">
                Digital Reporting Systems
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                Technology &amp; Performance Analytics
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Nine core performance indicators tracked daily to help management make informed
                decisions and achieve agency targets.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md items-stretch">
              {ANALYTICS_INDICATORS.map((item) => (
                <div
                  key={item.title}
                  className="p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex items-start gap-gutter-md"
                >
                  <span
                    className={`material-symbols-outlined ${item.iconColor} text-[24px] shrink-0`}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <div className="flex flex-col gap-gutter-xs">
                    <h3 className="font-title text-title-md text-light-on-surface">{item.title}</h3>
                    <p className="font-body text-body-md text-light-on-surface-variant text-balance">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Why Choose Simply Smart? */}
        <section
          id="why-us"
          className="py-section bg-light-surface-container-low border-t border-light-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="font-label text-label-sm text-light-primary uppercase">
                Our Advantage
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                Why Choose Simply Smart?
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
              {WHY_CHOOSE_CARDS.map((card) => (
                <article
                  key={card.title}
                  className="flex flex-col gap-gutter-md p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant h-full"
                >
                  <header className="flex flex-col items-start gap-gutter-sm">
                    <div
                      className={`w-11 h-11 rounded bg-light-surface-container-low ${card.iconColor} flex items-center justify-center shrink-0`}
                    >
                      <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                        {card.icon}
                      </span>
                    </div>
                    <h3 className="font-title text-title-lg text-light-on-surface text-balance">
                      {card.title}
                    </h3>
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {card.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 8, 9, 10. Vision, Mission & Future Growth */}
        <section className="py-section bg-light-primary text-light-on-primary">
          <div className="max-w-7xl mx-auto px-page-margin">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-xl items-stretch">
              {STRATEGIC_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="p-gutter-xl rounded-md bg-light-primary-container flex flex-col gap-gutter-md"
                >
                  <span
                    className="material-symbols-outlined text-light-secondary-container text-[28px]"
                    aria-hidden="true"
                  >
                    {pillar.icon}
                  </span>
                  <h2 className="font-headline text-headline-md text-light-on-primary">
                    {pillar.title}
                  </h2>
                  <p className="font-body text-body-md text-light-on-primary-container text-pretty">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Partner / Contact CTA */}
        <section id="contact" className="py-section bg-light-surface">
          <div className="max-w-7xl mx-auto px-page-margin">
            <div className="p-gutter-xl rounded-lg bg-light-surface-container-low border border-light-outline-variant grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
              <div className="lg:col-span-7 flex flex-col gap-gutter-md">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                  Partner With Simply Smart for Your LPG Agency Operations
                </h2>
                <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                  Building Safer Homes and Smarter Service Operations across Tamil Nadu and
                  Puducherry.
                </p>
              </div>
              <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-gutter-md">
                <button
                  type="button"
                  onClick={() => openPartnerModal('Chennai')}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md sm:px-gutter-lg py-3 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg whitespace-nowrap shrink-0 hover:bg-light-secondary-container hover:text-light-on-secondary-container transition-colors duration-state-change ease-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    mail
                  </span>
                  <span>Connect With Our Team</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-light-inverse-surface text-light-inverse-on-surface py-gutter-xl border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-headline text-title-lg text-light-on-primary">
              SIMPLY SMART PRIVATE LIMITED
            </span>
            <span className="font-label text-label-lg text-light-inverse-primary">
              Smart Management | Safe Connections | Strong Performance
            </span>
          </div>
          <p className="font-body text-body-md text-light-inverse-on-surface">
            Building Safer Homes and Smarter Service Operations.
          </p>
        </div>
      </footer>

      <PartnerInquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        preselectedLocation={modalBranch}
      />
    </div>
  );
}
