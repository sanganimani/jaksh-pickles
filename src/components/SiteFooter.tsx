import { PageView } from '../data/pickles';

interface SiteFooterProps {
  activePage: PageView;
  onNavigate: (page: PageView, sectionId?: string) => void;
}

export function SiteFooter({ activePage, onNavigate }: SiteFooterProps) {
  return (
    <footer className="border-t border-light-outline-variant bg-light-surface">
      <div className="max-w-7xl mx-auto px-5 lg:px-12 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-headline text-title-md text-light-on-surface">
            JAKSH PICKLES · GAON KUTIR
          </span>
          <span className="font-mono text-mono-sm text-light-on-surface-variant">
            UNJHA, GUJARAT · WHOLESALE@JAKSHPICKLES.IN
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-6">
          <a
            href="#catalog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home', 'catalog');
            }}
            className="font-body text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors"
          >
            Catalog
          </a>
          <a
            href="#formats"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home', 'formats');
            }}
            className="font-body text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors"
          >
            Pack Formats
          </a>
          {activePage === 'story' ? (
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('story', 'top');
              }}
              className="font-body text-label-md text-light-primary transition-colors"
            >
              Our Story
            </a>
          ) : (
            <a
              href="#specs"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home', 'specs');
              }}
              className="font-body text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors"
            >
              Trade Specs
            </a>
          )}
          <a
            href="#wholesale-form"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home', 'wholesale-form');
            }}
            className="font-body text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors"
          >
            Bulk Inquiry
          </a>
        </div>
      </div>
      <div className="village-band w-full" aria-hidden="true" />
    </footer>
  );
}
