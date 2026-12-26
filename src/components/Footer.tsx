import { IMAGES, SCREEN_OPTIONS, UNITS, type ScreenId } from '../data/krocokar';
import { SafeImage } from './SafeImage';

interface FooterProps {
  activeScreen: ScreenId;
  onSelectScreen: (screen: ScreenId) => void;
}

export function Footer({ activeScreen, onSelectScreen }: FooterProps) {
  if (activeScreen !== 'inicio') {
    return (
      <footer className="bg-surface border-t border-outline py-8">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin flex flex-col sm:flex-row items-center justify-between gap-4">
          <SafeImage
            src={IMAGES.logo}
            alt="Logotipo oficial Krocokar"
            className="h-9 w-auto object-contain"
            isLogo
          />
          <div className="flex flex-wrap items-center justify-center gap-4 text-body-sm text-on-surface-muted">
            {SCREEN_OPTIONS.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => onSelectScreen(option.id)}
                className={`font-label text-label-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeScreen === option.id ? 'text-primary' : 'text-on-surface-muted hover:text-primary'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
          <p className="font-body text-body-sm text-on-surface-muted">
            © 2026 Krocokar Customização Automotiva · São Paulo desde 1979
          </p>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-surface border-t border-outline pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-outline">
          <div className="flex flex-col gap-4">
            <SafeImage
              src={IMAGES.logo}
              alt="Logotipo oficial Krocokar"
              className="h-10 w-auto object-contain self-start"
              isLogo
            />
            <p className="font-body text-body-sm text-on-surface-muted">
              Customização automotiva, envelopamento, películas, PPF, som e multimídia em São Paulo desde 1979.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-label text-label-md text-primary uppercase">Links Rápidos</h3>
            <ul className="flex flex-col gap-2">
              <li>
                <a href="#inicio" className="font-body text-body-sm text-on-surface-muted hover:text-primary transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#servicos" className="font-body text-body-sm text-on-surface-muted hover:text-primary transition-colors">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#projetos" className="font-body text-body-sm text-on-surface-muted hover:text-primary transition-colors">
                  Projetos
                </a>
              </li>
              <li>
                <a href="#sobre" className="font-body text-body-sm text-on-surface-muted hover:text-primary transition-colors">
                  Sobre a Krocokar
                </a>
              </li>
              <li>
                <a href="#orcamento" className="font-body text-body-sm text-on-surface-muted hover:text-primary transition-colors">
                  Solicitar orçamento
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-label text-label-md text-primary uppercase">Unidades &amp; Telefones</h3>
            <div className="flex flex-col gap-3 font-body text-body-sm text-on-surface-muted">
              {UNITS.map((unit) => (
                <div key={unit.id}>
                  <p className="text-on-surface font-title text-title-md">{unit.shortName}</p>
                  <a href={unit.phoneHref} className="hover:text-primary transition-colors tabular-nums">
                    {unit.phone}
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-label text-label-md text-primary uppercase">Horários &amp; Redes</h3>
            <p className="font-body text-body-sm text-on-surface-muted">
              Seg. a sex.: 8h às 18h
              <br />
              Sábado: 8h às 14h
              <br />
              Domingo: fechado
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://krocokar.com.br/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Krocokar"
                className="inline-flex items-center justify-center w-10 h-10 rounded bg-surface-card border border-outline text-on-surface-muted hover:border-primary hover:text-primary transition-colors"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://krocokar.com.br/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube Krocokar"
                className="inline-flex items-center justify-center w-10 h-10 rounded bg-surface-card border border-outline text-on-surface-muted hover:border-primary hover:text-primary transition-colors"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
                </svg>
              </a>
              <a
                href="https://krocokar.com.br/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Krocokar"
                className="inline-flex items-center justify-center w-10 h-10 rounded bg-surface-card border border-outline text-on-surface-muted hover:border-primary hover:text-primary transition-colors"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-body-sm text-on-surface-muted">
          <p>© 2026 Krocokar Customização Automotiva. Todos os direitos reservados.</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {SCREEN_OPTIONS.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => onSelectScreen(option.id)}
                className={`font-label text-label-sm uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  activeScreen === option.id ? 'text-primary' : 'text-on-surface-muted hover:text-primary'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
          <p className="font-label text-label-sm text-primary uppercase whitespace-nowrap shrink-0">
            São Paulo · Desde 1979
          </p>
        </div>
      </div>
    </footer>
  );
}
