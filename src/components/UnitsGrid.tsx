import { Clock, ExternalLink, Map, MapPin, Phone } from 'lucide-react';
import { UNITS } from '../data/krocokar';

interface UnitsGridProps {
  variant?: 'full' | 'stacked' | 'conversion';
}

export function UnitsGrid({ variant = 'full' }: UnitsGridProps) {
  if (variant === 'stacked') {
    return (
      <div className="flex flex-col gap-6">
        <div>
          <span className="font-label text-label-md text-primary uppercase">Onde Estamos</span>
          <h2 className="font-headline text-headline-md text-on-surface mt-2">Unidades em São Paulo</h2>
        </div>

        {UNITS.map((unit) => (
          <article
            key={unit.id}
            className="bg-surface-card border border-outline rounded-md p-6 flex flex-col gap-3 hover:border-primary transition-colors"
          >
            <h3 className="font-title text-title-lg text-on-surface">{unit.name}</h3>
            <a
              href={unit.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-body-sm text-on-surface-muted hover:text-primary transition-colors"
            >
              <Map className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <span>{unit.addressShort}</span>
            </a>
            <a
              href={unit.phoneHref}
              className="inline-flex items-center gap-3 font-title text-title-md text-on-surface hover:text-primary transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <span>{unit.phone}</span>
            </a>
          </article>
        ))}

        <p className="font-body text-body-sm text-on-surface-muted">
          Horário de funcionamento: segunda a sexta, das 8h às 18h · sábado, das 8h às 14h · domingo fechado.
        </p>
      </div>
    );
  }

  if (variant === 'conversion') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        {UNITS.map((unit) => (
          <article
            key={unit.id}
            className="bg-surface border border-outline rounded-md p-6 flex flex-col justify-between gap-4 hover:border-primary transition-colors"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-label text-label-sm text-primary uppercase">{unit.zone}</span>
                <h3 className="font-headline text-headline-md text-on-surface mt-1">{unit.name}</h3>
                <a
                  href={unit.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-body-sm text-on-surface-muted hover:text-primary block mt-2 transition-colors"
                >
                  {unit.addressShort}
                </a>
              </div>
              <MapPin className="w-6 h-6 text-primary shrink-0" aria-hidden="true" />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-outline">
              <a
                href={unit.phoneHref}
                className="font-title text-title-md text-on-surface hover:text-primary tabular-nums transition-colors"
              >
                {unit.phone}
              </a>
              <a
                href={unit.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label-md text-primary uppercase hover:text-primary-hover transition-colors whitespace-nowrap"
              >
                Abrir no mapa →
              </a>
            </div>
          </article>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
      {UNITS.map((unit) => (
        <article
          key={unit.id}
          className="bg-surface border border-outline rounded-md p-6 sm:p-8 flex flex-col justify-between gap-6 transition-colors duration-card-hover hover:border-primary"
        >
          <div className="flex flex-col gap-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-label text-label-sm text-primary uppercase">{unit.zone}</span>
                <h3 className="font-headline text-headline-md text-on-surface mt-1">{unit.name}</h3>
              </div>
              <MapPin className="w-8 h-8 text-primary shrink-0" aria-hidden="true" />
            </div>

            <div className="flex flex-col gap-3 pt-2 border-t border-outline">
              <a
                href={unit.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-body-md text-on-surface-muted hover:text-primary transition-colors"
              >
                <Map className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span>{unit.address}</span>
              </a>

              <a
                href={unit.phoneHref}
                className="inline-flex items-center gap-3 font-title text-title-md text-on-surface hover:text-primary transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span>{unit.phone}</span>
              </a>

              <div className="flex items-center gap-3 text-body-sm text-on-surface-muted">
                <Clock className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span>{unit.hours}</span>
              </div>
            </div>
          </div>

          <div>
            <a
              href={unit.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-transparent text-on-surface border border-outline-subtle font-label px-5 py-2.5 rounded transition-colors duration-state-change hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap"
            >
              <span className="text-label-lg uppercase">Abrir no mapa</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}
