import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/krocokar';
import { SafeImage } from './SafeImage';

interface GalleryModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onQuoteSimilar: (serviceOption: string) => void;
}

export function GalleryModal({ project, onClose, onSelectProject, onQuoteSimilar }: GalleryModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const idx = PROJECTS.findIndex((p) => p.id === project.id);
        onSelectProject(PROJECTS[(idx + 1) % PROJECTS.length]);
      } else if (e.key === 'ArrowLeft') {
        const idx = PROJECTS.findIndex((p) => p.id === project.id);
        onSelectProject(PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length]);
      }
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onSelectProject]);

  if (!project) return null;

  const currentIndex = PROJECTS.findIndex((p) => p.id === project.id);
  const handlePrev = () => {
    onSelectProject(PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length]);
  };
  const handleNext = () => {
    onSelectProject(PROJECTS[(currentIndex + 1) % PROJECTS.length]);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-surface/95 flex items-center justify-center p-4 sm:p-8"
    >
      <div className="max-w-4xl w-full bg-surface-card border border-outline rounded-md overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-outline">
          <div className="min-w-0">
            <span className="font-label text-label-sm text-primary uppercase block">{project.category}</span>
            <h3 id="modal-title" className="font-title text-title-lg text-on-surface truncate">
              {project.modalTitle}
            </h3>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden sm:inline font-label text-label-sm text-on-surface-muted tabular-nums mr-1">
              {currentIndex + 1} / {PROJECTS.length}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Projeto anterior"
              className="inline-flex items-center justify-center w-10 h-10 rounded bg-surface border border-outline text-on-surface hover:border-primary hover:text-primary transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Próximo projeto"
              className="inline-flex items-center justify-center w-10 h-10 rounded bg-surface border border-outline text-on-surface hover:border-primary hover:text-primary transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Fechar visualização ampliada"
              className="inline-flex items-center justify-center w-10 h-10 rounded bg-surface border border-outline text-on-surface hover:border-primary hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="bg-surface flex-1 overflow-hidden flex items-center justify-center">
          <SafeImage
            src={project.image}
            alt={project.alt}
            fallbackLabel={project.title}
            className="w-full max-h-[60vh] object-contain mx-auto block"
          />
        </div>

        <div className="px-6 py-4 border-t border-outline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-body text-body-sm text-on-surface-muted">{project.description}</p>
          <button
            type="button"
            onClick={() => onQuoteSimilar(project.quoteOption)}
            className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary font-label px-5 py-2.5 rounded hover:bg-primary-hover transition-colors shrink-0 whitespace-nowrap cursor-pointer"
          >
            <span className="text-label-lg uppercase">Orçar projeto similar</span>
          </button>
        </div>
      </div>
    </div>
  );
}
