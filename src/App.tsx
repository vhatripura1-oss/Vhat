import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { FocusAreaSlug } from './data/content';
import { CmsProvider } from './context/CmsContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Header, PageRoute } from './components/Header';
import { HomePage } from './components/HomePage';

const AboutPage = lazy(() =>
  import('./components/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const FocusAreasPage = lazy(() =>
  import('./components/FocusAreasPage').then((m) => ({ default: m.FocusAreasPage }))
);
const ImpactPage = lazy(() =>
  import('./components/ImpactPage').then((m) => ({ default: m.ImpactPage }))
);
const NewsPage = lazy(() =>
  import('./components/NewsPage').then((m) => ({ default: m.NewsPage }))
);
const ContactPage = lazy(() =>
  import('./components/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const ReportsPage = lazy(() =>
  import('./components/ReportsPage').then((m) => ({ default: m.ReportsPage }))
);
const DonatePage = lazy(() =>
  import('./components/DonatePage').then((m) => ({ default: m.DonatePage }))
);
const StoriesPage = lazy(() =>
  import('./components/StoriesPage').then((m) => ({ default: m.StoriesPage }))
);
const AdminConsolePage = lazy(() =>
  import('./components/AdminConsolePage').then((m) => ({ default: m.AdminConsolePage }))
);

const pageTitles: Record<PageRoute, string> = {
  home: 'Voluntary Health Association of Tripura (VHAT) – Building a Healthier, Equitable & Empowered Society',
  about: 'About VHAT – History, Approach, President’s Message & Our Inspiration',
  'focus-areas': 'Focus Areas & Programmes – Voluntary Health Association of Tripura (VHAT)',
  impact: 'Impact & Achievements – Voluntary Health Association of Tripura (VHAT)',
  reports: 'Reports & Legal Documents – Voluntary Health Association of Tripura (VHAT)',
  stories: 'Stories of Change & Blog – Voluntary Health Association of Tripura (VHAT)',
  donate: 'Donate & Support Campaigns – Voluntary Health Association of Tripura (VHAT)',
  news: 'News & Events – Voluntary Health Association of Tripura (VHAT)',
  contact: 'Get Involved & Contact – Voluntary Health Association of Tripura (VHAT)',
  admin: 'Admin Console CMS – Voluntary Health Association of Tripura (VHAT)',
};

const parseHash = (): { page: PageRoute; focusArea: FocusAreaSlug } => {
  const raw = window.location.hash.replace(/^#\/?/, '');
  const [segment, sub] = raw.split('/');
  const validPages: PageRoute[] = [
    'about',
    'focus-areas',
    'impact',
    'reports',
    'stories',
    'donate',
    'news',
    'contact',
    'admin',
  ];
  const validFocusAreas: FocusAreaSlug[] = [
    'networking-advocacy',
    'welfare-of-divyangjans',
    'livelihood-skill-development',
    'environment',
    'health',
    'education',
    'care-protection-children',
  ];

  const page: PageRoute = validPages.includes(segment as PageRoute)
    ? (segment as PageRoute)
    : 'home';

  const focusArea: FocusAreaSlug = validFocusAreas.includes(sub as FocusAreaSlug)
    ? (sub as FocusAreaSlug)
    : 'networking-advocacy';

  return { page, focusArea };
};

function AppShell() {
  const initial =
    typeof window !== 'undefined'
      ? parseHash()
      : { page: 'home' as PageRoute, focusArea: 'networking-advocacy' as FocusAreaSlug };
  const [currentPage, setCurrentPage] = useState<PageRoute>(initial.page);
  const [activeFocusArea, setActiveFocusArea] = useState<FocusAreaSlug>(initial.focusArea);

  useEffect(() => {
    document.title = pageTitles[currentPage];
  }, [currentPage]);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHash();
      setCurrentPage(next.page);
      if (next.page === 'focus-areas') {
        setActiveFocusArea(next.focusArea);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback(
    (page: PageRoute, focusArea?: FocusAreaSlug, sectionId?: string) => {
      const targetFocus = focusArea ?? activeFocusArea;
      if (focusArea) {
        setActiveFocusArea(focusArea);
      }
      setCurrentPage(page);

      const newHash =
        page === 'home'
          ? '#/'
          : page === 'focus-areas'
          ? `#/focus-areas/${targetFocus}`
          : `#/${page}`;

      if (window.location.hash !== newHash) {
        window.location.hash = newHash;
      }

      if (sectionId) {
        window.setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 120);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [activeFocusArea]
  );

  const handleSelectFocusArea = useCallback((slug: FocusAreaSlug) => {
    setActiveFocusArea(slug);
    window.location.hash = `#/focus-areas/${slug}`;
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F2] text-[#122F2A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#072D26] focus:text-[#FFC107] focus:rounded-xl focus:text-sm focus:font-bold"
      >
        Skip to main content
      </a>

      <Header
        currentPage={currentPage}
        activeFocusArea={activeFocusArea}
        onNavigate={navigate}
      />

      <main id="main-content" className="flex-1">
        <Suspense
          fallback={
            <div className="min-h-[60vh] bg-[#F8F7F2] flex items-center justify-center px-4">
              <div className="w-9 h-9 rounded-full border-3 border-[#DCE8E3] border-t-[#00715D] animate-spin" />
            </div>
          }
        >
          {currentPage === 'home' && <HomePage onNavigate={navigate} />}
          {currentPage === 'about' && <AboutPage onNavigate={(page) => navigate(page)} />}
          {currentPage === 'focus-areas' && (
            <FocusAreasPage
              activeFocusArea={activeFocusArea}
              onSelectFocusArea={handleSelectFocusArea}
              onNavigate={(page) => navigate(page)}
            />
          )}
          {currentPage === 'impact' && <ImpactPage onNavigate={(page) => navigate(page)} />}
          {currentPage === 'reports' && <ReportsPage onNavigate={(page) => navigate(page)} />}
          {currentPage === 'stories' && <StoriesPage onNavigate={(page) => navigate(page)} />}
          {currentPage === 'donate' && <DonatePage />}
          {currentPage === 'news' && <NewsPage />}
          {currentPage === 'contact' && <ContactPage />}
          {currentPage === 'admin' && <AdminConsolePage />}
        </Suspense>
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <CmsProvider>
        <AppShell />
      </CmsProvider>
    </ErrorBoundary>
  );
}
