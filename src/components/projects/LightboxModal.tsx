import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { ProjectImage } from '@/types';

interface LightboxModalProps {
  images: ProjectImage[];
  currentIndex: number | null;
  projectName: string;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function LightboxModal({
  images,
  currentIndex,
  projectName,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);

  const isOpen = currentIndex !== null && images[currentIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;
    closeRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && images.length > 1) {
        onChangeIndex((currentIndex + 1) % images.length);
      } else if (e.key === 'ArrowLeft' && images.length > 1) {
        onChangeIndex((currentIndex - 1 + images.length) % images.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, currentIndex, images.length, onClose, onChangeIndex]);

  const activeImage = currentIndex !== null ? images[currentIndex] : undefined;

  return (
    <AnimatePresence>
      {isOpen && activeImage && currentIndex !== null ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${projectName} image viewer`}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[70] flex h-[100dvh] flex-col justify-between bg-[#111314]/94 p-4 sm:p-8 text-[#F2EFE8] backdrop-blur-md"
          onClick={onClose}
        >
          <div
            className="flex items-center justify-between gap-4 border-b border-[#F2EFE8]/15 pb-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 sm:gap-4 min-w-0">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#F2EFE8]/25 bg-[#171A1B]/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F2EFE8] hover:border-[#A58B65] hover:text-[#A58B65] transition-colors"
                aria-label="Go back to project page"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back</span>
              </button>
              <div className="min-w-0">
                <p className="truncate font-display text-xl text-[#F2EFE8]">{projectName}</p>
                {activeImage.caption ? (
                  <p className="truncate text-xs text-[#F2EFE8]/65 mt-0.5">{activeImage.caption}</p>
                ) : null}
              </div>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="inline-flex shrink-0 items-center justify-center rounded-full border border-[#F2EFE8]/25 bg-[#171A1B]/80 p-2.5 text-[#F2EFE8] hover:border-[#A58B65] hover:text-[#A58B65] transition-colors"
              aria-label="Close image lightbox"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div
            className="relative flex flex-1 min-h-0 items-center justify-center py-4 sm:py-6 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {images.length > 1 ? (
              <button
                type="button"
                onClick={() => onChangeIndex((currentIndex - 1 + images.length) % images.length)}
                className="absolute left-2 sm:left-4 z-10 rounded-full border border-[#F2EFE8]/25 bg-[#171A1B]/80 p-3 text-[#F2EFE8] hover:border-[#A58B65] hover:text-[#A58B65] transition-colors"
                aria-label="Previous project image"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
            ) : null}

            <img
              src={activeImage.src}
              alt={activeImage.alt}
              className="max-h-full max-w-full rounded-2xl object-contain border border-[#F2EFE8]/10 bg-[#171A1B]"
            />

            {images.length > 1 ? (
              <button
                type="button"
                onClick={() => onChangeIndex((currentIndex + 1) % images.length)}
                className="absolute right-2 sm:right-4 z-10 rounded-full border border-[#F2EFE8]/25 bg-[#171A1B]/80 p-3 text-[#F2EFE8] hover:border-[#A58B65] hover:text-[#A58B65] transition-colors"
                aria-label="Next project image"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          <div
            className="flex items-center justify-between border-t border-[#F2EFE8]/15 pt-4 text-xs text-[#F2EFE8]/60"
            onClick={(e) => e.stopPropagation()}
          >
            <span>
              Image {currentIndex + 1} of {images.length}
            </span>
            <span>Press Esc to close</span>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
