import { useCallback, useEffect, useState } from 'react';
import {
  QUOTE_SERVICE_OPTIONS,
  SCREEN_OPTIONS,
  type ProjectItem,
  type QuoteSubmission,
  type ScreenId,
} from './data/krocokar';
import { Footer } from './components/Footer';
import { GalleryModal } from './components/GalleryModal';
import { Header } from './components/Header';
import { ScreenSwitcher } from './components/ScreenSwitcher';
import { DirectConversionScreen } from './screens/DirectConversionScreen';
import { HomeScreen } from './screens/HomeScreen';
import { ImmersiveHeroScreen } from './screens/ImmersiveHeroScreen';
import { PortfolioFocusScreen } from './screens/PortfolioFocusScreen';

const QUOTES_STORAGE_KEY = 'krocokar_quote_requests';

function getInitialScreen(): ScreenId {
  if (typeof window === 'undefined') return 'inicio';
  const param = new URLSearchParams(window.location.search).get('view');
  if (SCREEN_OPTIONS.some((s) => s.id === param)) {
    return param as ScreenId;
  }
  return 'inicio';
}

function getInitialQuotes(): QuoteSubmission[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(QUOTES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenId>(getInitialScreen);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [selectedService, setSelectedService] = useState<string>(QUOTE_SERVICE_OPTIONS[0]);
  const [quotes, setQuotes] = useState<QuoteSubmission[]>(getInitialQuotes);

  useEffect(() => {
    document.documentElement.classList.toggle('reduced-motion', reducedMotion);
  }, [reducedMotion]);

  const handleSelectScreen = useCallback((screen: ScreenId) => {
    setActiveScreen(screen);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (screen === 'inicio') {
        url.searchParams.delete('view');
      } else {
        url.searchParams.set('view', screen);
      }
      window.history.replaceState({}, '', url.toString());
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const handleToggleReducedMotion = useCallback(() => {
    setReducedMotion((prev) => !prev);
  }, []);

  const handleSelectServiceForQuote = useCallback(
    (serviceOption: string, targetId?: string) => {
      setSelectedService(serviceOption);
      const id = targetId ?? (activeScreen === 'conversao' ? 'orcamento-hero' : 'orcamento');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
      }
    },
    [activeScreen, reducedMotion]
  );

  const handleQuoteSimilar = useCallback(
    (serviceOption: string) => {
      setActiveProject(null);
      handleSelectServiceForQuote(serviceOption);
    },
    [handleSelectServiceForQuote]
  );

  const handleSubmitQuote = useCallback((submission: Omit<QuoteSubmission, 'id' | 'createdAt'>) => {
    const newEntry: QuoteSubmission = {
      ...submission,
      id: `${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setQuotes((prev) => {
      const updated = [newEntry, ...prev].slice(0, 20);
      try {
        window.localStorage.setItem(QUOTES_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage quota errors
      }
      return updated;
    });
  }, []);

  const recentSubmission = quotes[0] ?? null;

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body antialiased selection:bg-primary selection:text-on-primary">
      <Header
        activeScreen={activeScreen}
        reducedMotion={reducedMotion}
        onToggleReducedMotion={handleToggleReducedMotion}
      />

      <main className="flex-1">
        {activeScreen === 'inicio' && (
          <HomeScreen
            reducedMotion={reducedMotion}
            selectedService={selectedService}
            onSelectServiceForQuote={handleSelectServiceForQuote}
            onOpenProject={setActiveProject}
            onSubmitQuote={handleSubmitQuote}
            recentSubmission={recentSubmission}
          />
        )}

        {activeScreen === 'hero-imersivo' && (
          <ImmersiveHeroScreen
            reducedMotion={reducedMotion}
            selectedService={selectedService}
            onSelectServiceForQuote={handleSelectServiceForQuote}
            onOpenProject={setActiveProject}
            onSubmitQuote={handleSubmitQuote}
            recentSubmission={recentSubmission}
          />
        )}

        {activeScreen === 'portfolio' && (
          <PortfolioFocusScreen
            reducedMotion={reducedMotion}
            selectedService={selectedService}
            onSelectServiceForQuote={handleSelectServiceForQuote}
            onOpenProject={setActiveProject}
            onSubmitQuote={handleSubmitQuote}
            recentSubmission={recentSubmission}
          />
        )}

        {activeScreen === 'conversao' && (
          <DirectConversionScreen
            selectedService={selectedService}
            onSelectServiceForQuote={handleSelectServiceForQuote}
            onOpenProject={setActiveProject}
            onSubmitQuote={handleSubmitQuote}
            recentSubmission={recentSubmission}
          />
        )}
      </main>

      <Footer activeScreen={activeScreen} onSelectScreen={handleSelectScreen} />

      <GalleryModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onSelectProject={setActiveProject}
        onQuoteSimilar={handleQuoteSimilar}
      />

      <ScreenSwitcher activeScreen={activeScreen} onSelectScreen={handleSelectScreen} />
    </div>
  );
}
