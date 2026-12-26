import { ArrowRight } from 'lucide-react';
import {
  IMAGES,
  PROJECTS,
  SERVICES,
  type ProjectItem,
  type QuoteSubmission,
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

export function ImmersiveHeroScreen({
  reducedMotion,
  selectedService,
  onSelectServiceForQuote,
  onOpenProject,
  onSubmitQuote,
  recentSubmission,
}: ScreenProps) {
  const featuredProjects = PROJECTS.slice(0, 3);

  return (
    <>
      {/* Hero Imersivo Full-Bleed */}
      <section
        id="inicio"
        className="relative bg-surface overflow-hidden border-b border-outline min-h-[620px] lg:min-h-[700px] flex items-center"
      >
        <SafeImage
          src={IMAGES.heroCar}
          alt="Veículo esportivo personalizado em estúdio escuro com detalhes em amarelo dourado"
          className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-media-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/85 to-surface/35" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-surface/40" aria-hidden="true" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-gutter-md sm:px-page-margin py-16 lg:py-24">
          <div className="max-w-2xl flex flex-col gap-6">
            <div className="hero-enter">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-surface-card border border-primary text-primary font-label uppercase text-label-sm">
                São Paulo · Desde 1979
              </span>
            </div>

            <h1 className="hero-enter hero-enter-delay-1 font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Seu carro. Seu estilo. <span className="text-primary">Nosso projeto.</span>
            </h1>

            <p className="hero-enter hero-enter-delay-2 font-body text-body-md md:text-body-lg text-on-surface-muted max-w-prose text-pretty">
              Customização automotiva, envelopamento, proteção PPF, som e vídeo em São Paulo desde 1979. Precisão de oficina especializada em cada detalhe.
            </p>

            <div className="hero-enter hero-enter-delay-3 flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#orcamento"
                className="inline-flex items-center justify-center gap-2 min-h-11 bg-primary text-on-primary font-label px-6 py-3.5 rounded transition-all duration-state-change hover:bg-primary-hover hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap shrink-0"
              >
                <span className="text-label-lg uppercase">Solicitar orçamento</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#servicos"
                className="inline-flex items-center justify-center gap-2 min-h-11 bg-transparent text-on-surface border border-outline-subtle font-label px-6 py-3.5 rounded transition-colors duration-state-change hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap shrink-0"
              >
                <span className="text-label-lg uppercase">Ver serviços</span>
              </a>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-8 mt-4 border-t border-outline max-w-lg">
              <div>
                <AnimatedCounter
                  target={1979}
                  reducedMotion={reducedMotion}
                  className="font-display text-headline-md text-primary"
                />
                <p className="font-body text-body-sm text-on-surface-muted">Fundação</p>
              </div>
              <div>
                <AnimatedCounter
                  target={45}
                  prefix="+"
                  reducedMotion={reducedMotion}
                  className="font-display text-headline-md text-primary"
                />
                <p className="font-body text-body-sm text-on-surface-muted">Anos em SP</p>
              </div>
              <div>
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

      {/* Seção Institucional */}
      <section id="sobre" className="py-section bg-surface-card border-b border-outline">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col gap-4">
              <span className="font-label text-label-md text-primary uppercase">Autoridade Automotiva</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Há mais de quatro décadas transformando carros e realizando projetos únicos.
              </h2>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Da aplicação de películas alemãs e PPF autorregenerativo até projetos acústicos sob medida, cada veículo passa por inspeção técnica rigorosa nas unidades Itaim e Santana.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-md overflow-hidden border border-outline bg-surface">
                <SafeImage
                  src={IMAGES.aboutWorkshop}
                  alt="Oficina e showroom Krocokar com veículos personalizados"
                  fallbackLabel="Oficina Krocokar"
                  className="w-full aspect-[16/9] object-cover block"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Serviços em cards horizontais */}
      <section id="servicos" className="py-section lg:py-section-lg bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="font-label text-label-md text-primary uppercase">Especialidades</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Serviços em destaque
              </h2>
            </div>
            <p className="font-body text-body-md text-on-surface-muted max-w-md">
              Acabamento limpo, materiais originais e garantia técnica em cada projeto.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="group bg-surface-card border border-outline rounded-md overflow-hidden grid grid-cols-1 sm:grid-cols-12 transition-colors duration-card-hover hover:border-primary"
              >
                <div className="sm:col-span-5 overflow-hidden bg-surface">
                  <SafeImage
                    src={service.image}
                    alt={service.title}
                    fallbackLabel={service.badge}
                    className="w-full h-full min-h-48 object-cover transition-transform duration-media-zoom group-hover:scale-105"
                  />
                </div>
                <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-4">
                  <div className="flex flex-col gap-2">
                    <span className="font-label text-label-sm text-primary uppercase">{service.badge === 'Película' ? 'Película 3M' : service.badge}</span>
                    <h3 className="font-title text-title-lg text-on-surface text-balance">{service.title}</h3>
                    <p className="font-body text-body-sm text-on-surface-muted">{service.horizontalDescription}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectServiceForQuote(service.quoteOption)}
                    className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:text-primary-hover self-start cursor-pointer"
                  >
                    <span>Solicitar orçamento</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Galeria de Projetos */}
      <section id="projetos" className="py-section lg:py-section-lg bg-surface-card border-y border-outline">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin">
          <div className="flex flex-col gap-3 mb-10">
            <span className="font-label text-label-md text-primary uppercase">Portfólio</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Projetos entregues
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.map((project, index) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onOpenProject(project)}
                className="group relative rounded-md overflow-hidden border border-outline bg-surface text-left aspect-[4/3] hover:border-primary transition-colors cursor-pointer"
              >
                <SafeImage
                  src={project.image}
                  alt={project.alt}
                  fallbackLabel={project.title}
                  className="w-full h-full object-cover transition-transform duration-media-zoom group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/35 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-5">
                  <span className="font-label text-label-sm text-primary uppercase">{project.shortCategory}</span>
                  <h3 className="font-title text-title-lg text-on-surface mt-1">
                    {index === 0 ? 'BMW X6 — Preto Fosco' : index === 1 ? 'Proteção Integral' : 'Projeto Acústico'}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Orçamento + Unidades */}
      <section id="orcamento" className="py-section lg:py-section-lg bg-surface carbon-surface">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6">
              <span className="font-label text-label-md text-primary uppercase">Orçamento</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mt-2 mb-6 text-balance">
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
        </div>
      </section>
    </>
  );
}
