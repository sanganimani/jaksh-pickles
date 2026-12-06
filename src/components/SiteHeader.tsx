import { useState } from 'react';
import { PageView } from '../data/pickles';

interface SiteHeaderProps {
  activePage: PageView;
  onNavigate: (page: PageView, sectionId?: string) => void;
}

export function SiteHeader({ activePage, onNavigate }: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (page: PageView, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-light-outline-variant bg-light-surface">
      <div className="max-w-7xl mx-auto px-5 lg:px-12 py-4 flex items-center justify-between gap-6">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home', 'top');
          }}
          className="flex items-center gap-3 shrink-0"
        >
          <div className="w-10 h-10 rounded bg-light-primary text-light-on-primary flex items-center justify-center border border-light-primary-container">
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              local_florist
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-title-lg text-light-on-surface leading-none tracking-wide whitespace-nowrap">
              JAKSH PICKLES
            </span>
            <span className="font-mono text-mono-sm text-light-on-surface-variant whitespace-nowrap">
              GAON ACHAAR · WHOLESALE
            </span>
          </div>
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          <a
            href="#catalog"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', 'catalog');
            }}
            className="font-body text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap shrink-0"
          >
            Achaar Catalog
          </a>
          <a
            href="#formats"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', 'formats');
            }}
            className="font-body text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap shrink-0"
          >
            Pack Formats
          </a>
          <a
            href="#specs"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', 'specs');
            }}
            className="font-body text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap shrink-0"
          >
            Trade Specs
          </a>
          <a
            href="#story"
            aria-current={activePage === 'story' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('story', 'top');
            }}
            className={`font-body text-label-lg transition-colors whitespace-nowrap shrink-0 ${
              activePage === 'story'
                ? 'text-light-primary underline underline-offset-8 decoration-2'
                : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            Our Story
          </a>
          <a
            href="#wholesale-form"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', 'wholesale-form');
            }}
            className="font-body text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap shrink-0"
          >
            Bulk Inquiry
          </a>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'wholesale-form')}
            className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="font-body text-label-lg">Request Quote</span>
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-5 py-4 flex flex-col gap-3"
        >
          <a
            href="#catalog"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', 'catalog');
            }}
            className="font-body text-label-lg text-light-on-surface hover:text-light-primary py-1"
          >
            Achaar Catalog
          </a>
          <a
            href="#formats"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', 'formats');
            }}
            className="font-body text-label-lg text-light-on-surface hover:text-light-primary py-1"
          >
            Pack Formats
          </a>
          <a
            href="#specs"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', 'specs');
            }}
            className="font-body text-label-lg text-light-on-surface hover:text-light-primary py-1"
          >
            Trade Specs
          </a>
          <a
            href="#story"
            aria-current={activePage === 'story' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('story', 'top');
            }}
            className={`font-body text-label-lg py-1 ${
              activePage === 'story' ? 'text-light-primary' : 'text-light-on-surface hover:text-light-primary'
            }`}
          >
            Our Story
          </a>
          <a
            href="#wholesale-form"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', 'wholesale-form');
            }}
            className="font-body text-label-lg text-light-on-surface hover:text-light-primary py-1"
          >
            Bulk Inquiry
          </a>
        </nav>
      )}
    </header>
  );
}
