import { MapPin } from 'lucide-react';
import {
  IMAGES,
  PROJECTS,
  SERVICES,
  type ProjectItem,
  type QuoteSubmission,
} from '../data/krocokar';
import { QuoteForm } from '../components/QuoteForm';
import { SafeImage } from '../components/SafeImage';
import { UnitsGrid } from '../components/UnitsGrid';

interface ScreenProps {
  selectedService: string;
  onSelectServiceForQuote: (serviceOption: string, targetId?: string) => void;
  onOpenProject: (project: ProjectItem) => void;
  onSubmitQuote: (submission: Omit<QuoteSubmission, 'id' | 'createdAt'>) => void;
  recentSubmission: QuoteSubmission | null;
}

export function DirectConversionScreen({
  selectedService,
  onSelectServiceForQuote,
  onOpenProject,
  onSubmitQuote,
  recentSubmission,
}: ScreenProps) {
  const recentProjects = PROJECTS.slice(0, 3);

  return (
    <>
      {/* Hero de Conversão Direta com Formulário Rápido no Topo */}
      <section id="inicio" className="relative bg-surface overflow-hidden border-b border-outline py-12 lg:py-20">
        <SafeImage
          src={IMAGES.heroCar}
          alt="Veículo esportivo personalizado Krocokar"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/90 to-surface/75" aria-hidden="true" />

        <div className="relative z-10 max-w-7xl mx-auto px-gutter-md sm:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <span className="inline-flex self-start items-center gap-2 px-3 py-1.5 rounded-sm bg-surface-card border border-primary text-primary font-label uppercase text-label-sm">
                São Paulo · Desde 1979
              </span>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                Seu carro. Seu estilo. <span className="text-primary">Nosso projeto.</span>
              </h1>

              <p className="font-body text-body-md md:text-body-lg text-on-surface-muted max-w-prose text-pretty">
                Envelopamento, PPF, películas 3M, som e multimídia nas unidades Itaim e Santana. Avaliação rápida e garantia de acabamento.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#servicos"
                  className="inline-flex items-center justify-center gap-2 min-h-11 bg-transparent text-on-surface border border-outline-subtle font-label px-6 py-3 rounded hover:border-primary hover:text-primary transition-colors whitespace-nowrap shrink-0"
                >
                  <span className="text-label-lg uppercase">Ver serviços</span>
                </a>
                <a
                  href="#unidades"
                  className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:text-primary-hover transition-colors whitespace-nowrap shrink-0"
                >
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>Itaim e Santana</span>
                </a>
              </div>
            </div>

            <div id="orcamento-hero" className="lg:col-span-5">
              <QuoteForm
                variant="quick"
                selectedService={selectedService}
                onSubmitQuote={onSubmitQuote}
                recentSubmission={recentSubmission}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Unidades em Destaque logo abaixo */}
      <section id="unidades" className="py-section bg-surface-card border-b border-outline">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin">
          <UnitsGrid variant="conversion" />
        </div>
      </section>

      {/* Serviços */}
      <section id="servicos" className="py-section lg:py-section-lg bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin">
          <div className="mb-10">
            <span className="font-label text-label-md text-primary uppercase">Especialidades</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mt-2">
              Serviços em destaque
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                onClick={() => onSelectServiceForQuote(service.badge, 'orcamento-hero')}
                className="group bg-surface-card border border-outline rounded-md overflow-hidden hover:border-primary transition-colors cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden bg-surface">
                  <SafeImage
                    src={service.image}
                    alt={service.badge}
                    fallbackLabel={service.badge}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-media-zoom"
                  />
                </div>
                <div className="p-6">
                  <span className="font-label text-label-sm text-primary uppercase">{service.badge}</span>
                  <h3 className="font-title text-title-lg text-on-surface mt-1 text-balance">
                    {service.id === 'pelicula' ? 'Películas 3M e antivandalismo' : service.title}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-muted mt-2">
                    {service.conversionDescription}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Galeria */}
      <section id="projetos" className="py-section bg-surface-card border-y border-outline">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mb-8">
            Projetos recentes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onOpenProject(project)}
                className="group overflow-hidden rounded-md border border-outline hover:border-primary transition-colors cursor-pointer"
              >
                <SafeImage
                  src={project.image}
                  alt={project.title}
                  fallbackLabel={project.title}
                  className="w-full aspect-[4/3] object-cover block group-hover:scale-105 transition-transform duration-media-zoom"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Sobre */}
      <section id="sobre" className="py-section bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="font-label text-label-md text-primary uppercase">Desde 1979</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mt-2 mb-4 text-balance">
              Há mais de quatro décadas transformando carros e realizando projetos únicos.
            </h2>
            <p className="font-body text-body-md text-on-surface-muted">
              Seg. a sex., das 8h às 18h · Sáb., das 8h às 14h · Domingo fechado.
            </p>
          </div>
          <div className="lg:col-span-5">
            <SafeImage
              src={IMAGES.aboutWorkshop}
              alt="Oficina Krocokar"
              fallbackLabel="Oficina Krocokar"
              className="w-full aspect-[4/3] object-cover rounded-md border border-outline"
            />
          </div>
        </div>
      </section>
    </>
  );
}
