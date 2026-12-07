import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Expand, X } from 'lucide-react';

export type ResearchPaperId =
  | 'esa-xr-2026'
  | 'aivr-2026'
  | 'icmlai-2026'
  | 'xrm-2026'
  | 'vr-summit-2026';

interface ResearchPaperAnimationProps {
  paperId: string;
  paused: boolean;
  title?: string;
  venue?: string;
}

interface AnimeResearchPlate {
  src: string;
  alt: string;
  caption: string;
  motionClass: string;
  fallbackGradient: string;
  accentColor: string;
}

const ANIME_RESEARCH_PLATES: Record<ResearchPaperId, AnimeResearchPlate> = {
  'esa-xr-2026': {
    src: '/src/assets/images/research_esa_xr_analog_1796557277308.jpg',
    alt: 'Makoto Shinkai inspired twilight space analog crater terrain with glowing geodesic habitat dome and mixed-reality terrain contours',
    caption: 'Space Analog MR',
    motionClass: 'anime-kenburns-1',
    fallbackGradient: 'from-[#0D1630] via-[#1E274D] to-[#5A2F49]',
    accentColor: '#9CE2FF',
  },
  'aivr-2026': {
    src: '/src/assets/images/research_aivr_sustainable_xr_1796557277650.jpg',
    alt: 'Makoto Shinkai inspired twilight Kobe coastal botanical glass pavilion woven with luminous jade and golden spatial energy streams',
    caption: 'Sustainable XR · Kobe',
    motionClass: 'anime-kenburns-2',
    fallbackGradient: 'from-[#071A24] via-[#0F2A36] to-[#173A3C]',
    accentColor: '#7AE7BC',
  },
  'icmlai-2026': {
    src: '/src/assets/images/research_icmlai_neural_glasses_1796557278092.jpg',
    alt: 'Makoto Shinkai inspired sunset window study with minimalist smart glasses reflecting glowing rose and sky-blue neural wave filaments',
    caption: 'Neural Smart Glasses',
    motionClass: 'anime-kenburns-3',
    fallbackGradient: 'from-[#1B1836] via-[#3A274A] to-[#6E3B56]',
    accentColor: '#FFB5C8',
  },
  'xrm-2026': {
    src: '/src/assets/images/research_xrm_ideation_mr_1796557279765.jpg',
    alt: 'Makoto Shinkai inspired golden-hour creative studio with floating rose-gold crystal mind-map branches and holographic sketch boards',
    caption: 'Spatial Ideation MR',
    motionClass: 'anime-kenburns-4',
    fallbackGradient: 'from-[#241B35] via-[#472B3F] to-[#74423C]',
    accentColor: '#FFE09E',
  },
  'vr-summit-2026': {
    src: '/src/assets/images/research_vr_summit_medcaresnap_1796557280111.jpg',
    alt: 'Makoto Shinkai inspired European university courtyard at golden twilight with luminous emerald and coral spatial AR rescue guidance arcs',
    caption: 'Spatial AR Cardiac Demo',
    motionClass: 'anime-kenburns-1',
    fallbackGradient: 'from-[#101C30] via-[#1C3346] to-[#4E3548]',
    accentColor: '#7AE7BC',
  },
};

/**
 * Makoto Shinkai & Studio Ghibli-inspired animated anime artwork plates for each
 * of Ashish's 2026 research papers and live demonstrations. Combines smooth
 * compositor-only camera drift, delicate optical overlays, zero-broken-image fallback,
 * and a click-to-expand high-resolution lightbox view.
 */
export const ResearchPaperAnimation: React.FC<ResearchPaperAnimationProps> = ({
  paperId,
  paused,
  title,
  venue,
}) => {
  const [imgError, setImgError] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const plate =
    ANIME_RESEARCH_PLATES[paperId as ResearchPaperId] ??
    ANIME_RESEARCH_PLATES['esa-xr-2026'];

  useEffect(() => {
    if (!expanded) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [expanded]);

  const renderKineticOverlay = () => (
    <>
      {/* Subtle Shinkai golden-hour / twilight rim bloom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_80%_18%,rgba(255,214,227,0.22),transparent_50%)]"
      />

      {/* Delicate domain-matched kinetic optical accent */}
      {paperId === 'esa-xr-2026' && (
        <motion.div
          aria-hidden="true"
          animate={paused ? { x: '-10%' } : { x: ['-120%', '220%'] }}
          transition={{ duration: 5.5, repeat: Infinity, repeatDelay: 1.5, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-transparent via-[#9CE2FF]/25 to-transparent"
        />
      )}

      {paperId === 'aivr-2026' && (
        <motion.div
          aria-hidden="true"
          animate={paused ? { opacity: 0.35 } : { opacity: [0.18, 0.52, 0.18] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_52%_58%,rgba(122,231,188,0.28),transparent_56%)]"
        />
      )}

      {paperId === 'icmlai-2026' && (
        <motion.div
          aria-hidden="true"
          animate={paused ? { x: '-20%', opacity: 0 } : { x: ['-130%', '240%'], opacity: [0, 0.75, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, repeatDelay: 2.2, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent"
        />
      )}

      {paperId === 'xrm-2026' && (
        <motion.div
          aria-hidden="true"
          animate={paused ? { opacity: 0.35 } : { opacity: [0.2, 0.55, 0.2] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_58%_44%,rgba(255,196,214,0.28),transparent_52%)]"
        />
      )}

      {paperId === 'vr-summit-2026' && (
        <motion.span
          aria-hidden="true"
          animate={
            paused
              ? { scale: 1, opacity: 0.35 }
              : { scale: [0.75, 1.55], opacity: [0.65, 0] }
          }
          transition={{ duration: 1.15, repeat: Infinity, ease: 'easeOut' }}
          className="pointer-events-none absolute top-[46%] right-[26%] z-10 h-9 w-9 rounded-full border border-[#7AE7BC]/80"
        />
      )}

      {/* Subtle anime film-frame corner viewfinder ticks */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-2 z-10 opacity-75">
        <span className="absolute top-0 left-0 h-2.5 w-2.5 border-t border-l border-white/50" />
        <span className="absolute top-0 right-0 h-2.5 w-2.5 border-t border-r border-white/50" />
        <span className="absolute bottom-0 left-0 h-2.5 w-2.5 border-b border-l border-white/35" />
        <span className="absolute bottom-0 right-0 h-2.5 w-2.5 border-b border-r border-white/35" />
      </div>
    </>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setExpanded(true)}
        aria-label={`View full anime artwork for ${title ?? plate.caption}`}
        className={`group/plate relative mt-3.5 block aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#D8CFC2]/90 bg-gradient-to-br ${plate.fallbackGradient} text-left shadow-md shadow-[#171C28]/12 ring-1 ring-inset ring-white/15 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C83E4D]/75 hover:shadow-lg hover:shadow-[#C83E4D]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83E4D] dark:border-white/14 dark:shadow-black/45 dark:hover:border-[#F47292]/75 dark:hover:shadow-[#F47292]/20`}
      >
        {!imgError ? (
          <img
            src={plate.src}
            alt={plate.alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            onError={() => setImgError(true)}
            className={`h-full w-full object-cover contrast-[1.03] saturate-[1.06] transition-transform duration-500 ease-out group-hover/plate:scale-[1.05] ${
              paused ? '' : plate.motionClass
            }`}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center px-4 text-center">
            <span className="font-display text-xs font-semibold text-white/85">
              {plate.caption}
            </span>
          </div>
        )}

        {renderKineticOverlay()}

        {/* Clean measured bottom scrim ensuring WCAG AA contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-center justify-between gap-2 bg-gradient-to-t from-[#070B14]/92 via-[#070B14]/45 to-transparent px-3 pt-7 pb-2 text-[10.5px] font-medium text-white/92"
        >
          <span className="truncate">{plate.caption}</span>
          <span className="inline-flex items-center gap-1 text-white/75 opacity-0 transition-opacity duration-150 group-hover/plate:opacity-100 shrink-0">
            <Expand className="h-3 w-3" aria-hidden="true" />
          </span>
        </div>
      </button>

      {/* High-Resolution Anime Artwork Lightbox Modal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {expanded && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={title ?? plate.caption}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setExpanded(false)}
                className="fixed inset-0 z-50 flex items-center justify-center bg-[#060913]/84 p-4 sm:p-6 backdrop-blur-md no-print"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 10 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#0B1020] shadow-2xl"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    {!imgError ? (
                      <img
                        src={plate.src}
                        alt={plate.alt}
                        referrerPolicy="no-referrer"
                        className={`h-full w-full object-cover ${paused ? '' : plate.motionClass}`}
                      />
                    ) : (
                      <div className={`h-full w-full bg-gradient-to-br ${plate.fallbackGradient}`} />
                    )}
                    {renderKineticOverlay()}

                    <button
                      type="button"
                      onClick={() => setExpanded(false)}
                      aria-label="Close research artwork preview"
                      className="absolute top-3.5 right-3.5 z-30 flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-[#070B14]/75 text-white backdrop-blur-md transition-colors hover:bg-[#C83E4D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#070B14]/95 via-[#070B14]/65 to-transparent p-5 pt-16 sm:p-6 text-white">
                      <p className="font-mono text-xs font-medium text-[#FFB5C8]">
                        {venue ? `${venue} · ${plate.caption}` : plate.caption}
                      </p>
                      {title && (
                        <h3 className="mt-1 font-display text-lg font-bold tracking-tight text-white sm:text-xl">
                          {title}
                        </h3>
                      )}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
};
