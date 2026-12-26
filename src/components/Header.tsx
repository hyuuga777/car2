import { useEffect, useState } from 'react';
import { Menu, Phone, PauseCircle, PlayCircle, X } from 'lucide-react';
import { IMAGES, type ScreenId } from '../data/krocokar';
import { SafeImage } from './SafeImage';

interface NavLinkItem {
  href: string;
  label: string;
}

const NAV_BY_SCREEN: Record<ScreenId, NavLinkItem[]> = {
  inicio: [
    { href: '#inicio', label: 'Início' },
    { href: '#servicos', label: 'Serviços' },
    { href: '#projetos', label: 'Projetos' },
    { href: '#sobre', label: 'Sobre a Krocokar' },
    { href: '#unidades', label: 'Unidades' },
    { href: '#orcamento', label: 'Contato' },
  ],
  'hero-imersivo': [
    { href: '#inicio', label: 'Início' },
    { href: '#sobre', label: 'Desde 1979' },
    { href: '#servicos', label: 'Serviços' },
    { href: '#projetos', label: 'Projetos' },
    { href: '#unidades', label: 'Unidades' },
  ],
  portfolio: [
    { href: '#inicio', label: 'Início' },
    { href: '#projetos', label: 'Projetos' },
    { href: '#servicos', label: 'Serviços' },
    { href: '#sobre', label: 'Sobre a Krocokar' },
    { href: '#unidades', label: 'Unidades' },
  ],
  conversao: [
    { href: '#inicio', label: 'Início' },
    { href: '#unidades', label: 'Unidades' },
    { href: '#servicos', label: 'Serviços' },
    { href: '#projetos', label: 'Projetos' },
    { href: '#sobre', label: 'Desde 1979' },
  ],
};

interface HeaderProps {
  activeScreen: ScreenId;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
}

export function Header({ activeScreen, reducedMotion, onToggleReducedMotion }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#inicio');
  const navLinks = NAV_BY_SCREEN[activeScreen];
  const quoteHref = activeScreen === 'conversao' ? '#orcamento-hero' : '#orcamento';

  useEffect(() => {
    setMobileOpen(false);
    setActiveHash('#inicio');
  }, [activeScreen]);

  const handleNavClick = (href: string) => {
    setActiveHash(href);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-sm border-b border-outline">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin h-20 flex items-center justify-between gap-4">
        <a
          href="#inicio"
          onClick={() => handleNavClick('#inicio')}
          className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
          aria-label="Krocokar — Página inicial"
        >
          <SafeImage
            src={IMAGES.logo}
            alt="Logotipo oficial Krocokar"
            className="h-10 sm:h-11 w-auto object-contain"
            isLogo
          />
        </a>

        <nav className="hidden lg:flex items-center gap-6" aria-label="Navegação principal">
          {navLinks.map((link) => {
            const isActive = activeHash === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`group relative py-2 font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ${
                  isActive ? 'text-on-surface hover:text-primary' : 'text-on-surface-muted hover:text-primary'
                }`}
              >
                <span>{link.label}</span>
                <span
                  className={`absolute left-0 bottom-0 w-full h-0.5 bg-primary transition-transform duration-state-change origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          {activeScreen === 'conversao' ? (
            <a
              href="tel:+551130730001"
              className="hidden md:inline-flex items-center gap-2 font-label text-label-md text-primary hover:text-primary-hover tabular-nums whitespace-nowrap shrink-0"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Itaim (11) 3073-0001</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={onToggleReducedMotion}
              aria-pressed={reducedMotion}
              title={reducedMotion ? 'Ativar animações' : 'Alternar redução de animações'}
              aria-label={reducedMotion ? 'Ativar animações' : 'Reduzir animações'}
              className={`hidden sm:inline-flex items-center justify-center w-10 h-10 rounded bg-surface-card border transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                reducedMotion
                  ? 'border-primary text-primary'
                  : 'border-outline text-on-surface-muted hover:border-primary hover:text-primary'
              }`}
            >
              {reducedMotion ? (
                <PlayCircle className="w-5 h-5" aria-hidden="true" />
              ) : (
                <PauseCircle className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          )}

          <a
            href={quoteHref}
            onClick={() => handleNavClick(quoteHref)}
            className="inline-flex items-center justify-center gap-2 min-h-11 bg-primary text-on-primary font-label px-3.5 sm:px-6 py-2.5 sm:py-3 rounded transition-all duration-state-change ease-state-change hover:bg-primary-hover hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface whitespace-nowrap shrink-0"
          >
            <span className="text-label-lg uppercase sm:hidden">Orçamento</span>
            <span className="text-label-lg uppercase hidden sm:inline">Solicitar orçamento</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded bg-surface-card border border-outline text-on-surface transition-colors duration-state-change hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          className="lg:hidden bg-surface-card border-t border-outline px-gutter-md py-4"
          aria-label="Navegação móvel"
        >
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`py-2.5 px-3 rounded font-label text-label-lg transition-colors ${
                  activeHash === link.href
                    ? 'text-on-surface bg-surface-elevated'
                    : 'text-on-surface-muted hover:bg-surface-elevated hover:text-primary'
                }`}
              >
                {link.label}
              </a>
            ))}

            <button
              type="button"
              onClick={onToggleReducedMotion}
              aria-pressed={reducedMotion}
              className="mt-2 py-2.5 px-3 rounded border border-outline text-left font-label text-label-md text-on-surface-muted hover:border-primary hover:text-primary transition-colors flex items-center gap-2"
            >
              {reducedMotion ? (
                <PlayCircle className="w-4 h-4 text-primary" aria-hidden="true" />
              ) : (
                <PauseCircle className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{reducedMotion ? 'Ativar animações' : 'Reduzir animações'}</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
