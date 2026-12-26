import { useState, type MouseEvent } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Clock,
  Maximize2,
  Palette,
  Zap,
} from 'lucide-react';
import {
  COMPLEMENTARY_SERVICES,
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

export function HomeScreen({
  reducedMotion,
  selectedService,
  onSelectServiceForQuote,
  onOpenProject,
  onSubmitQuote,
  recentSubmission,
}: ScreenProps) {
  const [stageTransform, setStageTransform] = useState('perspective(1000px) rotateY(0deg) rotateX(0deg)');
  const [sheenOffset, setSheenOffset] = useState(0);

  const handleStageMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setStageTransform(
      `perspective(1000px) rotateY(${(x * 3).toFixed(2)}deg) rotateX(${(-y * 2).toFixed(2)}deg)`
    );
    setSheenOffset(Number((x * 16).toFixed(1)));
  };

  const handleStageMouseLeave = () => {
    setStageTransform('perspective(1000px) rotateY(0deg) rotateX(0deg)');
    setSheenOffset(0);
  };

  return (
    <>
      {/* Hero principal */}
      <section id="inicio" className="relative bg-surface carbon-surface overflow-hidden border-b border-outline">
        <div className="absolute inset-0 pointer-events-none opacity-30" aria-hidden="true">
          <div className="absolute top-0 right-1/4 w-px h-full bg-outline" />
          <div className="absolute top-0 right-1/2 w-px h-full bg-outline" />
          <div className="absolute bottom-12 left-0 w-32 h-0.5 bg-primary" />
        </div>

        <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col gap-6 z-10">
              <div className="hero-enter">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-surface-card border border-primary text-primary font-label uppercase text-label-sm">
                  São Paulo · Desde 1979
                </span>
              </div>

              <h1 className="hero-enter hero-enter-delay-1 font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                Seu carro. Seu estilo. <span className="text-primary">Nosso projeto.</span>
              </h1>

              <p className="hero-enter hero-enter-delay-2 font-body text-body-md md:text-body-lg text-on-surface-muted max-w-prose text-pretty">
                Customização automotiva, som, vídeo e proteção de pintura em São Paulo desde 1979. Acabamento de precisão para transformar cada detalhe do seu veículo.
              </p>

              <div className="hero-enter hero-enter-delay-3 flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#orcamento"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary font-label px-6 py-3.5 rounded transition-all duration-state-change ease-state-change hover:bg-primary-hover hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface whitespace-nowrap shrink-0"
                >
                  <span className="text-label-lg uppercase">Solicitar orçamento</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="#servicos"
                  className="inline-flex items-center justify-center gap-2 bg-transparent text-on-surface border border-outline-subtle font-label px-6 py-3.5 rounded transition-all duration-state-change ease-state-change hover:border-primary hover:text-primary hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap shrink-0"
                >
                  <span className="text-label-lg uppercase">Ver serviços</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div
                onMouseMove={handleStageMouseMove}
                onMouseLeave={handleStageMouseLeave}
                style={{ transform: stageTransform, transformStyle: 'preserve-3d' }}
                className="relative rounded-md overflow-hidden border border-outline bg-surface-card transition-transform duration-card-hover ease-card-hover"
              >
                <SafeImage
                  src={IMAGES.heroCar}
                  alt="Veículo esportivo personalizado em estúdio escuro com detalhes em amarelo dourado"
                  fallbackLabel="Krocokar Custom Studio"
                  className="w-full aspect-video object-cover block"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface/80 via-transparent to-transparent pointer-events-none" />
                <div
                  style={{ transform: `translateX(${sheenOffset}px)` }}
                  className="absolute inset-0 metallic-sheen transition-transform duration-media-zoom"
                />

                <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 flex items-center justify-between gap-4 border-t border-outline bg-surface/85">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-2 h-6 bg-primary rounded-sm shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="font-label text-label-sm text-primary uppercase">Estúdio Especializado</p>
                      <p className="font-body text-body-sm text-on-surface truncate">
                        Envelopamento · PPF · Som &amp; Multimídia
                      </p>
                    </div>
                  </div>
                  <span className="hidden sm:inline-block font-label text-label-md text-on-surface-muted tabular-nums whitespace-nowrap shrink-0">
                    ITAIM &amp; SANTANA
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seção de Serviços em destaque */}
      <section id="servicos" className="py-section lg:py-section-lg bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl flex flex-col gap-3">
              <span className="font-label text-label-md text-primary uppercase">Especialidades Krocokar</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Serviços de alta precisão para o seu veículo
              </h2>
            </div>
            <p className="font-body text-body-md text-on-surface-muted max-w-md text-pretty">
              Materiais certificados, instalação limpa e garantia de acabamento em todas as etapas do projeto.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="group bg-surface-card border border-outline rounded-md overflow-hidden flex flex-col h-full transition-all duration-card-hover ease-card-hover hover:border-primary hover:-translate-y-1"
              >
                <div className="relative overflow-hidden aspect-[4/3] bg-surface">
                  <SafeImage
                    src={service.image}
                    alt={service.alt}
                    fallbackLabel={service.badge}
                    className="w-full h-full object-cover transition-transform duration-media-zoom ease-media-zoom group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-sm bg-primary text-on-primary font-label text-label-sm uppercase">
                    {service.badge}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col gap-2">
                  <h3 className="font-title text-title-lg text-on-surface-card text-balance">{service.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-muted">{service.description}</p>
                </div>
                <div className="px-6 pb-6 pt-3 border-t border-outline flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onSelectServiceForQuote(service.quoteOption)}
                    className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:text-primary-hover transition-colors duration-state-change cursor-pointer"
                  >
                    <span>Solicitar orçamento</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            {COMPLEMENTARY_SERVICES.map((item) => {
              const Icon = item.icon === 'palette' ? Palette : Zap;
              return (
                <article
                  key={item.id}
                  onClick={() => onSelectServiceForQuote(item.quoteOption)}
                  className="bg-surface-card border border-outline rounded-md p-6 flex items-start gap-4 transition-colors duration-card-hover hover:border-primary cursor-pointer"
                >
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded bg-surface border border-outline text-primary shrink-0">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col gap-1.5 flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-title text-title-lg text-on-surface-card">{item.title}</h3>
                      <span className="font-label text-label-sm text-primary uppercase whitespace-nowrap shrink-0">
                        {item.tag}
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-on-surface-muted">{item.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Seção Institucional */}
      <section id="sobre" className="py-section lg:py-section-lg bg-surface-card border-y border-outline">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="relative rounded-md overflow-hidden border border-outline bg-surface">
                <SafeImage
                  src={IMAGES.aboutWorkshop}
                  alt="Oficina e showroom Krocokar com veículos personalizados sob iluminação profissional"
                  fallbackLabel="Oficina Krocokar — Desde 1979"
                  className="w-full aspect-[4/3] object-cover block"
                />
                <div className="absolute bottom-4 left-4 bg-surface/90 border border-outline px-4 py-2 rounded">
                  <span className="font-label text-label-md text-primary uppercase">
                    Tradição &amp; Tecnologia · Desde 1979
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-6">
              <span className="font-label text-label-md text-primary uppercase">Sobre a Krocokar</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Há mais de quatro décadas transformando carros e realizando projetos únicos.
              </h2>
              <p className="font-body text-body-md text-on-surface-muted max-w-prose text-pretty">
                Fundada em 1979 em São Paulo, a Krocokar une experiência artesanal de oficina especializada com equipamentos e materiais de última geração. Cada projeto recebe atendimento consultivo para preservar a originalidade e elevar o padrão estético e tecnológico do veículo.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-outline">
                <div className="bg-surface border border-outline rounded p-4 flex flex-col gap-1">
                  <AnimatedCounter
                    target={1979}
                    reducedMotion={reducedMotion}
                    className="font-display text-headline-lg text-primary"
                  />
                  <span className="font-body text-body-sm text-on-surface-muted">Ano de fundação</span>
                </div>
                <div className="bg-surface border border-outline rounded p-4 flex flex-col gap-1">
                  <AnimatedCounter
                    target={45}
                    prefix="+"
                    reducedMotion={reducedMotion}
                    className="font-display text-headline-lg text-primary"
                  />
                  <span className="font-body text-body-sm text-on-surface-muted">Anos de mercado</span>
                </div>
                <div className="bg-surface border border-outline rounded p-4 flex flex-col gap-1 col-span-2 sm:col-span-1">
                  <AnimatedCounter
                    target={2}
                    reducedMotion={reducedMotion}
                    className="font-display text-headline-lg text-primary"
                  />
                  <span className="font-body text-body-sm text-on-surface-muted">Unidades em SP</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Galeria de Projetos */}
      <section id="projetos" className="py-section lg:py-section-lg bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl flex flex-col gap-3">
              <span className="font-label text-label-md text-primary uppercase">Portfólio Real</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Projetos e veículos personalizados
              </h2>
            </div>
            <p className="font-body text-body-md text-on-surface-muted max-w-md text-pretty">
              Clique em qualquer projeto para ampliar os detalhes de acabamento.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            {PROJECTS.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onOpenProject(project)}
                className={`${project.spanClass} ${project.aspectClass} group relative rounded-md overflow-hidden border border-outline bg-surface-card text-left transition-colors duration-card-hover hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer`}
              >
                <SafeImage
                  src={project.image}
                  alt={project.alt}
                  fallbackLabel={project.title}
                  className="w-full h-full object-cover transition-transform duration-media-zoom ease-media-zoom group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/35 to-transparent opacity-90 group-hover:opacity-95 transition-opacity duration-card-hover" />
                <div className="absolute bottom-0 inset-x-0 p-6 flex items-end justify-between gap-4">
                  <div className="min-w-0">
                    <span className="font-label text-label-sm text-primary uppercase block">{project.category}</span>
                    <h3 className="font-headline text-headline-sm text-on-surface mt-1">{project.title}</h3>
                  </div>
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded bg-surface-card border border-outline text-primary shrink-0 group-hover:bg-primary group-hover:text-on-primary transition-colors duration-state-change">
                    <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Chamada para Orçamento */}
      <section id="orcamento" className="py-section lg:py-section-lg bg-surface border-t border-outline carbon-surface">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 flex flex-col gap-5">
              <span className="font-label text-label-md text-primary uppercase">Orçamento Sob Medida</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Vamos criar um projeto único para o seu carro?
              </h2>
              <p className="font-body text-body-md text-on-surface-muted max-w-prose text-pretty">
                Fale com a equipe Krocokar e solicite uma avaliação. Indique o serviço desejado e retornaremos rapidamente com as melhores opções de materiais e prazos.
              </p>

              <div className="flex flex-col gap-3 pt-2">
                <div className="flex items-center gap-3">
                  <BadgeCheck className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                  <span className="font-body text-body-sm text-on-surface">
                    Atendimento consultivo nas unidades Itaim e Santana
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                  <span className="font-body text-body-sm text-on-surface">
                    Prazos ágeis: envelopamento parcial a partir de 4 horas
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <QuoteForm
                variant="full"
                selectedService={selectedService}
                onSubmitQuote={onSubmitQuote}
                recentSubmission={recentSubmission}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Unidades */}
      <section id="unidades" className="py-section lg:py-section-lg bg-surface-card border-t border-outline">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin">
          <div className="flex flex-col gap-3 mb-12">
            <span className="font-label text-label-md text-primary uppercase">Onde Estamos</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Nossas unidades em São Paulo
            </h2>
          </div>

          <UnitsGrid variant="full" />
        </div>
      </section>
    </>
  );
}
