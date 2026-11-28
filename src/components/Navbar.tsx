import { NAV_LINKS } from '../data/simplySmartData';

interface NavbarProps {
  onPartnerClick: () => void;
}

export function Navbar({ onPartnerClick }: NavbarProps) {

  return (
    <header className="sticky top-0 z-50 bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin h-20 flex items-center justify-between gap-gutter-md">
        <a
          href="#top"
          className="flex items-center gap-gutter-sm shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded"
        >
          <div className="w-10 h-10 rounded bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
              local_fire_department
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-title-md text-light-primary leading-none whitespace-nowrap">
              SIMPLY SMART
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant whitespace-nowrap">
              PRIVATE LIMITED
            </span>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-gutter-lg">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={onPartnerClick}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md sm:px-gutter-lg py-2.5 sm:py-3 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg whitespace-nowrap shrink-0 hover:bg-light-secondary-container hover:text-light-on-secondary-container transition-colors duration-state-change ease-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span>Partner With Us</span>
          </button>
        </div>
      </div>
    </header>
  );
}
