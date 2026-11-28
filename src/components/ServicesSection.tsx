import { KeyboardEvent, useRef, useState } from 'react';
import { SERVICES } from '../data/simplySmartData';

export function ServicesSection() {
  const [activeServiceId, setActiveServiceId] = useState<string>(SERVICES[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (e.key === 'ArrowRight') nextIndex = (index + 1) % SERVICES.length;
    else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + SERVICES.length) % SERVICES.length;
    else if (e.key === 'Home') nextIndex = 0;
    else if (e.key === 'End') nextIndex = SERVICES.length - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      setActiveServiceId(SERVICES[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section id="services" className="py-section bg-light-surface">
      <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span
            role="status"
            className="inline-flex items-center gap-gutter-xs px-3 py-1 rounded-full bg-light-surface-container text-light-primary font-label text-label-sm self-start"
          >
            <span>Comprehensive LPG Solutions</span>
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Our Services for LPG Agencies
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            End-to-end field services designed to support gas agencies, protect households, and
            elevate customer engagement.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-lg">
          <div
            role="tablist"
            aria-label="LPG agency services"
            className="flex flex-wrap gap-gutter-sm p-gutter-xs rounded bg-light-surface-container-low border border-light-outline-variant"
          >
            {SERVICES.map((service, index) => {
              const isSelected = activeServiceId === service.id;
              return (
                <button
                  key={service.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  role="tab"
                  id={`tab-${service.id}`}
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`panel-${service.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveServiceId(service.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                    isSelected
                      ? 'bg-light-primary text-light-on-primary'
                      : 'text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    {service.icon}
                  </span>
                  <span>{service.tabLabel}</span>
                </button>
              );
            })}
          </div>

          {SERVICES.map((service) => {
            const isSelected = activeServiceId === service.id;
            const isOddPoints = service.points.length % 2 === 1;
            return (
              <div
                key={service.id}
                role="tabpanel"
                id={`panel-${service.id}`}
                aria-labelledby={`tab-${service.id}`}
                tabIndex={0}
                hidden={!isSelected}
                className="p-gutter-xl rounded-md bg-light-surface-container-lowest border border-light-outline-variant"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
                  <div className="lg:col-span-5 flex flex-col gap-gutter-md">
                    <h3 className="font-headline text-headline-md text-light-on-surface">
                      {service.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {service.description}
                    </p>
                  </div>
                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    {service.points.map((point, idx) => {
                      const spanTwo = isOddPoints && idx === service.points.length - 1;
                      return (
                        <div
                          key={point}
                          className={`flex items-center gap-gutter-sm p-3 rounded bg-light-surface-container-low ${
                            spanTwo ? 'sm:col-span-2' : ''
                          }`}
                        >
                          <span
                            className={`material-symbols-outlined ${service.checkIconColor} text-[20px] shrink-0`}
                            aria-hidden="true"
                          >
                            check_circle
                          </span>
                          <span className="font-body text-body-md text-light-on-surface">
                            {point}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
