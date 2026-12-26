import { useState } from 'react';
import {
  IMAGES,
  PROJECTS,
  SERVICES,
  type ProjectItem,
  type QuoteSubmission,
  type ServiceCategory,
} from '../data/krocokar';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { QuoteForm } from '../components/QuoteForm';
import { SafeImage } from '../components/SafeImage';
import { UnitsGrid } from '../components/UnitsGrid';

interface ScreenProps {
  reducedMotion: boolean;
  selectedService: string;
  onSelectServiceForQuote: (serviceOption: string, targetId?: string) => void;
  onOpenProject: (project: ProjectItem) => void;
  onSubmitQuote: (submission: Omit<QuoteSubmission, 'id' | 'createdAt'>) => void;
  recentSubmission: QuoteSubmission | null;
}

const FILTER_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'estetica', label: 'Estética & PPF' },
  { id: 'som', label: 'Som & Multimídia' },
];

export function PortfolioFocusScreen({
  reducedMotion,
  selectedService,
  onSelectServiceForQuote,
  onOpenProject,
  onSubmitQuote,
  recentSubmission,
}: ScreenProps) {
  const [filter, setFilter] = useState<ServiceCategory>('all');

  const visibleServices =
    filter === 'all' ? SERVICES : SERVICES.filter((service) => service.category === filter);

  return (
    <>
      {/* Hero Compacto + Showroom Visual */}
      <section id="inicio" className="bg-surface carbon-surface border-b border-outline py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 flex flex-col gap-5">
              <span className="inline-flex self-start items-center gap-2 px-3 py-1.5 rounded-sm bg-surface-card border border-primary text-primary font-label uppercase text-label-sm">
                São Paulo · Desde 1979
              </span>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                Seu carro. Seu estilo. <span className="text-primary">Nosso projeto.</span>
              </h1>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Customização automotiva, som, vídeo e proteção de pintura em São Paulo desde 1979.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#orcamento"
                  className="inline-flex items-center justify-center gap-2 min-h-11 bg-primary text-on-primary font-label px-6 py-3 rounded hover:bg-primary-hover transition-colors whitespace-nowrap shrink-0"
                >
                  <span className="text-label-lg uppercase">Solicitar orçamento</span>
                </a>
                <a
                  href="#projetos"
                  className="inline-flex items-center justify-center gap-2 min-h-11 bg-transparent text-on-surface border border-outline-subtle font-label px-6 py-3 rounded hover:border-primary hover:text-primary transition-colors whitespace-nowrap shrink-0"
                >
                  <span className="text-label-lg uppercase">Explorar projetos</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative rounded-md overflow-hidden border border-outline bg-surface-card">
                <SafeImage
                  src={IMAGES.heroCar}
                  alt="Veículo esportivo personalizado Krocokar"
                  fallbackLabel="Showroom Krocokar"
                  className="w-full aspect-video object-cover block"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface/75 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfólio em Destaque logo após o Hero */}
      <section id="projetos" className="py-section lg:py-section-lg bg-surface-card border-b border-outline">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="font-label text-label-md text-primary uppercase">Portfólio Krocokar</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mt-2">
                Projetos e veículos personalizados
              </h2>
            </div>
            <p className="font-body text-body-sm text-on-surface-muted max-w-sm">
              Clique em qualquer veículo para abrir a visualização ampliada.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROJECTS.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onOpenProject(project)}
                className="group relative rounded-md overflow-hidden border border-outline bg-surface text-left aspect-[3/4] hover:border-primary transition-colors cursor-pointer"
              >
                <SafeImage
                  src={project.image}
                  alt={project.alt}
                  fallbackLabel={project.shortTitle}
                  className="w-full h-full object-cover transition-transform duration-media-zoom group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/35 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-5">
                  <span className="font-label text-label-sm text-primary uppercase">
                    {project.shortCategory === 'PPF Brilhante' ? 'PPF' : project.shortCategory}
                  </span>
                  <h3 className="font-title text-title-lg text-on-surface mt-1">{project.shortTitle}</h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Serviços com Filtro Interativo por Categoria */}
      <section id="servicos" className="py-section lg:py-section-lg bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <span className="font-label text-label-md text-primary uppercase">Catálogo Técnico</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mt-2">
                Serviços especializados
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filtrar serviços">
              {FILTER_TABS.map((tab) => {
                const isActive = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setFilter(tab.id)}
                    className={`min-h-11 px-4 py-2 rounded font-label text-label-md uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-card border border-outline text-on-surface-muted hover:border-primary hover:text-primary'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {visibleServices.map((service) => (
              <article
                key={service.id}
                onClick={() => onSelectServiceForQuote(service.quoteOption)}
                className="group bg-surface-card border border-outline rounded-md overflow-hidden flex flex-col hover:border-primary transition-colors cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden bg-surface">
                  <SafeImage
                    src={service.image}
                    alt={service.title}
                    fallbackLabel={service.badge}
                    className="w-full h-full object-cover transition-transform duration-media-zoom group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col gap-2">
                  <span className="font-label text-label-sm text-primary uppercase">{service.badge}</span>
                  <h3 className="font-title text-title-lg text-on-surface text-balance">{service.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-muted">{service.portfolioDescription}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Sobre */}
      <section id="sobre" className="py-section bg-surface-card border-y border-outline">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <SafeImage
              src={IMAGES.aboutWorkshop}
              alt="Oficina Krocokar desde 1979"
              fallbackLabel="Oficina Krocokar"
              className="w-full aspect-[4/3] object-cover rounded-md border border-outline"
            />
          </div>
          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="font-label text-label-md text-primary uppercase">Desde 1979</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Há mais de quatro décadas transformando carros e realizando projetos únicos.
            </h2>
            <p className="font-body text-body-md text-on-surface-muted">
              Atendimento especializado nas unidades Itaim e Santana, combinando tradição, precisão técnica e materiais certificados.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-2">
              <div className="bg-surface border border-outline rounded p-4">
                <AnimatedCounter
                  target={1979}
                  reducedMotion={reducedMotion}
                  className="font-display text-headline-md text-primary"
                />
                <p className="font-body text-body-sm text-on-surface-muted">Fundação</p>
              </div>
              <div className="bg-surface border border-outline rounded p-4">
                <AnimatedCounter
                  target={45}
                  prefix="+"
                  reducedMotion={reducedMotion}
                  className="font-display text-headline-md text-primary"
                />
                <p className="font-body text-body-sm text-on-surface-muted">Anos</p>
              </div>
              <div className="bg-surface border border-outline rounded p-4">
                <AnimatedCounter
                  target={2}
                  reducedMotion={reducedMotion}
                  className="font-display text-headline-md text-primary"
                />
                <p className="font-body text-body-sm text-on-surface-muted">Unidades</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Orçamento + Unidades */}
      <section id="orcamento" className="py-section lg:py-section-lg bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mb-4 text-balance">
              Vamos criar um projeto único para o seu carro?
            </h2>
            <QuoteForm
              variant="compact"
              selectedService={selectedService}
              onSubmitQuote={onSubmitQuote}
              recentSubmission={recentSubmission}
            />
          </div>

          <div id="unidades" className="lg:col-span-6">
            <UnitsGrid variant="stacked" />
          </div>
        </div>
      </section>
    </>
  );
}
