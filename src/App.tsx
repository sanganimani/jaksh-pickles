import { useCallback, useEffect, useState } from 'react';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { PageView } from './data/pickles';
import { HomePage } from './pages/HomePage';
import { StoryPage } from './pages/StoryPage';

export default function App() {
  const [activePage, setActivePage] = useState<PageView>(() => {
    return window.location.hash === '#story' ? 'story' : 'home';
  });
  const [packFormat, setPackFormat] = useState('Retail Cases (12 × 12 oz)');
  const [orderNotes, setOrderNotes] = useState('');

  useEffect(() => {
    document.title =
      activePage === 'story'
        ? 'Jaksh Pickles — Village Story & Heritage'
        : 'Jaksh Pickles — Gaon Craft & Wholesale Trade';
  }, [activePage]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'story') {
        setActivePage('story');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (
        hash === 'catalog' ||
        hash === 'formats' ||
        hash === 'specs' ||
        hash === 'wholesale-form' ||
        hash === 'top' ||
        hash === ''
      ) {
        setActivePage('home');
        if (hash && hash !== 'top') {
          requestAnimationFrame(() => {
            document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
          });
        }
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(sectionId);
    target?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleNavigate = useCallback(
    (page: PageView, sectionId?: string) => {
      const switchingPage = page !== activePage;
      setActivePage(page);

      if (page === 'story') {
        if (window.location.hash !== '#story') {
          window.history.pushState(null, '', '#story');
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const targetHash = sectionId && sectionId !== 'top' ? `#${sectionId}` : '#top';
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }

      if (switchingPage) {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            scrollToSection(sectionId || 'top');
          });
        });
      } else {
        scrollToSection(sectionId || 'top');
      }
    },
    [activePage, scrollToSection]
  );

  const handleSelectSku = useCallback(
    (skuLabel: string) => {
      setOrderNotes((prev) => {
        const current = prev.trim();
        if (current.includes(skuLabel)) {
          return prev;
        }
        return current ? `${current}\n- ${skuLabel}` : `- ${skuLabel}`;
      });
      scrollToSection('wholesale-form');
    },
    [scrollToSection]
  );

  const handleSelectFormat = useCallback(
    (formatValue: string) => {
      setPackFormat(formatValue);
      scrollToSection('wholesale-form');
    },
    [scrollToSection]
  );

  const handleRequestTastingBox = useCallback(() => {
    setPackFormat('Buyer Sample Kit');
    handleNavigate('home', 'wholesale-form');
  }, [handleNavigate]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Village Handloom Ribbon */}
      <div className="village-band w-full" aria-hidden="true" />

      <SiteHeader activePage={activePage} onNavigate={handleNavigate} />

      <main id="top" className="flex-1">
        {activePage === 'home' ? (
          <HomePage
            packFormat={packFormat}
            onPackFormatChange={setPackFormat}
            orderNotes={orderNotes}
            onOrderNotesChange={setOrderNotes}
            onSelectSku={handleSelectSku}
            onSelectFormat={handleSelectFormat}
            onScrollToSection={scrollToSection}
          />
        ) : (
          <StoryPage
            onNavigate={handleNavigate}
            onRequestTastingBox={handleRequestTastingBox}
          />
        )}
      </main>

      <SiteFooter activePage={activePage} onNavigate={handleNavigate} />
    </div>
  );
}
