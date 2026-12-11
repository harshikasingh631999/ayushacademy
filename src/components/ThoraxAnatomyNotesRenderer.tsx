import React, { useCallback, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  ArrowUp,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import {
  THORAX_ANATOMY_HEADER,
  THORAX_ANATOMY_SECTIONS,
  type ThoraxContentBlock,
  type ThoraxDiagramId,
} from '../data/anatomyThoraxNotes';

function renderRichInline(text: string): React.ReactNode {
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith('**') && token.endsWith('**') && token.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-ink">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith('*') && token.endsWith('*') && token.length > 2) {
      return (
        <em key={idx} className="italic">
          {token.slice(1, -1)}
        </em>
      );
    }
    return <React.Fragment key={idx}>{token}</React.Fragment>;
  });
}

function ThoraxDiagram({
  diagramId,
  ariaLabel,
  caption,
}: {
  diagramId: ThoraxDiagramId;
  ariaLabel: string;
  caption: string;
}) {
  return (
    <figure className="my-5 p-4 sm:p-5 rounded-xl bg-subtle/60 border border-line">
      {diagramId === 'mediastinum-sagittal' && (
        <svg
          viewBox="0 0 300 200"
          role="img"
          aria-label={ariaLabel}
          className="w-full h-auto max-w-[520px] mx-auto block text-ink"
        >
          <rect
            x="20"
            y="10"
            width="260"
            height="180"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.45"
          />
          <rect
            x="20"
            y="10"
            width="18"
            height="180"
            className="fill-amber-600/35 dark:fill-amber-400/35"
          />
          <rect
            x="262"
            y="10"
            width="18"
            height="180"
            className="fill-amber-600/35 dark:fill-amber-400/35"
          />
          <text
            transform="translate(30 100) rotate(-90)"
            textAnchor="middle"
            className="fill-current text-[10px] font-medium"
          >
            STERNUM
          </text>
          <text
            transform="translate(272 100) rotate(90)"
            textAnchor="middle"
            className="fill-current text-[10px] font-medium"
          >
            VERTEBRAE
          </text>
          <line
            x1="38"
            y1="60"
            x2="262"
            y2="60"
            className="stroke-red-700 dark:stroke-red-400"
            strokeWidth="2"
            strokeDasharray="6 3"
          />
          <line
            x1="75"
            y1="60"
            x2="75"
            y2="190"
            stroke="currentColor"
            strokeOpacity="0.45"
          />
          <line
            x1="205"
            y1="60"
            x2="205"
            y2="190"
            stroke="currentColor"
            strokeOpacity="0.45"
          />
          <text
            x="150"
            y="32"
            textAnchor="middle"
            className="fill-current text-[12px] font-bold"
          >
            SUPERIOR
          </text>
          <text
            x="150"
            y="48"
            textAnchor="middle"
            className="fill-current text-[11px]"
          >
            thymus, arch, trachea, oesophagus
          </text>
          <text
            x="150"
            y="76"
            textAnchor="middle"
            className="fill-red-700 dark:fill-red-400 text-[10px] font-medium"
          >
            plane: sternal angle to T4/T5 disc
          </text>
          <text
            transform="translate(58 130) rotate(-90)"
            textAnchor="middle"
            className="fill-current text-[12px]"
          >
            ANTERIOR
          </text>
          <text
            x="140"
            y="125"
            textAnchor="middle"
            className="fill-current text-[12px] font-bold"
          >
            MIDDLE
          </text>
          <text
            x="140"
            y="141"
            textAnchor="middle"
            className="fill-current text-[12px]"
          >
            heart + pericardium
          </text>
          <text
            transform="translate(236 130) rotate(90)"
            textAnchor="middle"
            className="fill-current text-[12px]"
          >
            POSTERIOR
          </text>
        </svg>
      )}

      {diagramId === 'lung-roots' && (
        <svg
          viewBox="0 0 300 150"
          role="img"
          aria-label={ariaLabel}
          className="w-full h-auto max-w-[520px] mx-auto block text-ink"
        >
          <text
            x="40"
            y="14"
            textAnchor="middle"
            className="fill-current text-[12px] font-bold"
          >
            Right root
          </text>
          <text
            x="262"
            y="14"
            textAnchor="middle"
            className="fill-current text-[12px] font-bold"
          >
            Left root
          </text>
          <circle cx="40" cy="42" r="15" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <text x="40" y="46" textAnchor="middle" className="fill-current text-[12px] font-semibold">
            B
          </text>
          <circle
            cx="40"
            cy="82"
            r="15"
            fill="none"
            className="stroke-blue-700 dark:stroke-blue-400"
            strokeWidth="2"
          />
          <text x="40" y="86" textAnchor="middle" className="fill-current text-[12px] font-semibold">
            A
          </text>
          <circle
            cx="40"
            cy="122"
            r="15"
            fill="none"
            className="stroke-red-700 dark:stroke-red-400"
            strokeWidth="2"
          />
          <text x="40" y="126" textAnchor="middle" className="fill-current text-[12px] font-semibold">
            V
          </text>
          <circle
            cx="262"
            cy="42"
            r="15"
            fill="none"
            className="stroke-blue-700 dark:stroke-blue-400"
            strokeWidth="2"
          />
          <text x="262" y="46" textAnchor="middle" className="fill-current text-[12px] font-semibold">
            A
          </text>
          <circle cx="262" cy="82" r="15" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <text x="262" y="86" textAnchor="middle" className="fill-current text-[12px] font-semibold">
            B
          </text>
          <circle
            cx="262"
            cy="122"
            r="15"
            fill="none"
            className="stroke-red-700 dark:stroke-red-400"
            strokeWidth="2"
          />
          <text
            x="262"
            y="126"
            textAnchor="middle"
            className="fill-current text-[12px] font-semibold"
          >
            V
          </text>
          <text x="82" y="70" className="fill-current text-[12px]">
            B = bronchus
          </text>
          <text x="82" y="86" className="fill-current text-[12px]">
            A = pulmonary artery
          </text>
          <text x="82" y="102" className="fill-current text-[12px]">
            V = pulmonary veins
          </text>
        </svg>
      )}

      {diagramId === 'heart-blood-flow' && (
        <svg
          viewBox="0 0 480 300"
          role="img"
          aria-label={ariaLabel}
          className="w-full h-auto max-w-[560px] mx-auto block text-ink"
        >
          <defs>
            <marker
              id="thorax-heart-arrow"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto"
            >
              <path d="M0 0L10 5L0 10z" fill="currentColor" />
            </marker>
          </defs>
          <rect
            x="180"
            y="10"
            width="100"
            height="34"
            rx="6"
            fill="none"
            stroke="currentColor"
          />
          <text
            x="230"
            y="32"
            textAnchor="middle"
            className="fill-current text-[12px] font-bold"
          >
            LUNGS
          </text>
          <rect
            x="70"
            y="90"
            width="110"
            height="60"
            rx="8"
            className="fill-blue-700/15 dark:fill-blue-400/20 stroke-blue-700 dark:stroke-blue-400"
            strokeWidth="2"
          />
          <text
            x="125"
            y="124"
            textAnchor="middle"
            className="fill-current text-[12px] font-bold"
          >
            Right atrium
          </text>
          <rect
            x="70"
            y="190"
            width="110"
            height="60"
            rx="8"
            className="fill-blue-700/15 dark:fill-blue-400/20 stroke-blue-700 dark:stroke-blue-400"
            strokeWidth="2"
          />
          <text
            x="125"
            y="224"
            textAnchor="middle"
            className="fill-current text-[12px] font-bold"
          >
            Right ventricle
          </text>
          <rect
            x="280"
            y="90"
            width="110"
            height="60"
            rx="8"
            className="fill-red-700/15 dark:fill-red-400/20 stroke-red-700 dark:stroke-red-400"
            strokeWidth="2"
          />
          <text
            x="335"
            y="124"
            textAnchor="middle"
            className="fill-current text-[12px] font-bold"
          >
            Left atrium
          </text>
          <rect
            x="280"
            y="190"
            width="110"
            height="60"
            rx="8"
            className="fill-red-700/15 dark:fill-red-400/20 stroke-red-700 dark:stroke-red-400"
            strokeWidth="2"
          />
          <text
            x="335"
            y="224"
            textAnchor="middle"
            className="fill-current text-[12px] font-bold"
          >
            Left ventricle
          </text>
          <line
            x1="125"
            y1="62"
            x2="125"
            y2="88"
            stroke="currentColor"
            strokeWidth="1.5"
            markerEnd="url(#thorax-heart-arrow)"
          />
          <text x="133" y="78" className="fill-current text-[11px]">
            SVC, IVC, coronary sinus
          </text>
          <line
            x1="125"
            y1="150"
            x2="125"
            y2="188"
            stroke="currentColor"
            strokeWidth="1.5"
            markerEnd="url(#thorax-heart-arrow)"
          />
          <text x="133" y="174" className="fill-current text-[11px]">
            Tricuspid valve
          </text>
          <line
            x1="335"
            y1="150"
            x2="335"
            y2="188"
            stroke="currentColor"
            strokeWidth="1.5"
            markerEnd="url(#thorax-heart-arrow)"
          />
          <text x="343" y="174" className="fill-current text-[11px]">
            Mitral valve
          </text>
          <path
            d="M70 220 H30 V27 H178"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            markerEnd="url(#thorax-heart-arrow)"
          />
          <text
            transform="translate(46 150) rotate(-90)"
            textAnchor="middle"
            className="fill-current text-[11px]"
          >
            Pulmonary valve, trunk
          </text>
          <path
            d="M282 27 H425 V120 H392"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            markerEnd="url(#thorax-heart-arrow)"
          />
          <text x="292" y="20" className="fill-current text-[11px]">
            4 pulmonary veins
          </text>
          <path
            d="M390 220 H455 V70"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            markerEnd="url(#thorax-heart-arrow)"
          />
          <text x="396" y="238" className="fill-current text-[11px]">
            Aortic valve
          </text>
          <text
            x="462"
            y="150"
            transform="rotate(90 462 150)"
            textAnchor="middle"
            className="fill-current text-[11px]"
          >
            Aorta, to body
          </text>
        </svg>
      )}

      <figcaption className="text-center text-xs text-amber-800 dark:text-amber-300 mt-3 font-medium">
        {caption}
      </figcaption>
    </figure>
  );
}

function RenderBlock({ block }: { block: ThoraxContentBlock }) {
  switch (block.type) {
    case 'subheading':
      return (
        <h4 className="font-display text-base sm:text-lg font-bold text-brand-ink mt-5 mb-2 first:mt-1">
          {block.text}
        </h4>
      );

    case 'paragraph':
      return (
        <p className="text-sm sm:text-[15px] leading-[1.7] text-ink my-2.5">
          {renderRichInline(block.text)}
        </p>
      );

    case 'bullets':
      return (
        <ul className="list-disc pl-5 space-y-1.5 my-2.5 text-sm sm:text-[15px] leading-[1.68] text-ink">
          {block.items.map((item, idx) => (
            <li key={idx}>{renderRichInline(item)}</li>
          ))}
        </ul>
      );

    case 'ordered':
      return (
        <ol className="list-decimal pl-5 space-y-2 my-3 text-sm sm:text-[15px] leading-[1.68] text-ink">
          {block.items.map((item, idx) => (
            <li key={idx} className="pl-1">
              {renderRichInline(item)}
            </li>
          ))}
        </ol>
      );

    case 'table':
      return (
        <div className="my-4 overflow-x-auto rounded-xl border border-line">
          <table className="w-full text-left text-xs sm:text-sm border-collapse bg-surface">
            <thead>
              <tr className="bg-emerald-50/90 dark:bg-emerald-950/45 text-ink">
                {block.headers.map((head, idx) => (
                  <th
                    key={idx}
                    className="px-3 py-2.5 font-semibold border-b border-r last:border-r-0 border-line align-top"
                  >
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {block.rows.map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className="hover:bg-subtle/40 transition-colors"
                >
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className="px-3 py-2.5 border-r last:border-r-0 border-line text-ink align-top leading-relaxed tabular-nums"
                    >
                      {renderRichInline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case 'flow':
      return (
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 my-3.5">
          {block.steps.map((step, idx) => (
            <React.Fragment key={idx}>
              <span className="inline-block px-2.5 py-1.5 rounded-lg bg-surface border border-brand/50 text-xs sm:text-sm text-ink leading-snug">
                {renderRichInline(step)}
              </span>
              {idx < block.steps.length - 1 && (
                <ArrowRight
                  className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400 shrink-0"
                  aria-hidden="true"
                />
              )}
            </React.Fragment>
          ))}
        </div>
      );

    case 'callout': {
      const palette =
        block.variant === 'mnemonic'
          ? {
              box: 'bg-amber-50/85 dark:bg-amber-950/35 border-amber-300/80 dark:border-amber-700/60',
              title: 'text-amber-900 dark:text-amber-200',
              icon: <Lightbulb className="w-4 h-4 text-amber-700 dark:text-amber-300 shrink-0 mt-0.5" />,
            }
          : block.variant === 'high-yield'
            ? {
                box: 'bg-emerald-50/85 dark:bg-emerald-950/35 border-emerald-300/80 dark:border-emerald-700/60',
                title: 'text-emerald-900 dark:text-emerald-200',
                icon: <Sparkles className="w-4 h-4 text-emerald-700 dark:text-emerald-300 shrink-0 mt-0.5" />,
              }
            : {
                box: 'bg-rose-50/85 dark:bg-rose-950/35 border-rose-300/80 dark:border-rose-700/60',
                title: 'text-rose-900 dark:text-rose-200',
                icon: <AlertCircle className="w-4 h-4 text-rose-700 dark:text-rose-300 shrink-0 mt-0.5" />,
              };

      return (
        <div className={`my-3.5 p-3.5 sm:p-4 rounded-xl border ${palette.box} space-y-2.5`}>
          {block.entries.map((entry, idx) => (
            <div key={idx} className="flex items-start gap-2.5">
              {idx === 0 ? palette.icon : <span className="w-4 shrink-0" aria-hidden="true" />}
              <div className="min-w-0 text-sm leading-relaxed text-ink">
                <p className={`font-bold text-xs sm:text-sm mb-0.5 ${palette.title}`}>
                  {entry.title}
                </p>
                <p>{renderRichInline(entry.body)}</p>
              </div>
            </div>
          ))}
        </div>
      );
    }

    case 'diagram':
      return (
        <ThoraxDiagram
          diagramId={block.diagramId}
          ariaLabel={block.ariaLabel}
          caption={block.caption}
        />
      );
  }
}

export function ThoraxAnatomyNotesRenderer() {
  const topRef = useRef<HTMLDivElement | null>(null);
  const [openIds, setOpenIds] = useState<Set<string>>(
    () => new Set(THORAX_ANATOMY_SECTIONS.map((s) => s.id))
  );

  const toggleSection = useCallback((id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const expandAll = useCallback(() => {
    setOpenIds(new Set(THORAX_ANATOMY_SECTIONS.map((s) => s.id)));
  }, []);

  const collapseAll = useCallback(() => {
    setOpenIds(new Set());
  }, []);

  const jumpToSection = useCallback((id: string) => {
    setOpenIds((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });
    window.requestAnimationFrame(() => {
      const target = document.getElementById(`thorax-sec-${id}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }, []);

  const scrollToTop = useCallback(() => {
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <div ref={topRef} className="space-y-5">
      {/* Study Banner */}
      <div className="rounded-xl bg-[#103D30] text-[#F3EFE3] p-4 sm:p-5 border border-[#1E5B47]">
        <p className="text-xs text-[#E3C37A] font-medium mb-1">
          {THORAX_ANATOMY_HEADER.breadcrumb}
        </p>
        <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-tight">
          {THORAX_ANATOMY_HEADER.title}
        </h3>
        <p className="text-xs sm:text-sm text-[#E3C37A] mt-1">
          {THORAX_ANATOMY_HEADER.subtitle}
        </p>
      </div>

      {/* How to use callout */}
      <div className="rounded-xl bg-subtle/70 border border-line px-4 py-3 text-xs sm:text-sm text-ink leading-relaxed">
        <strong className="font-semibold text-ink">How to use: </strong>
        {THORAX_ANATOMY_HEADER.howToUse}
      </div>

      {/* Expand/Collapse Controls + Section Quick Jump Navigation */}
      <div className="space-y-3 no-print">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-mono text-ink-secondary tabular-nums">
            {openIds.size} of {THORAX_ANATOMY_SECTIONS.length} sections expanded
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={expandAll}
              className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-surface text-brand-ink border border-brand/40 hover:bg-brand-soft transition-colors cursor-pointer"
            >
              Expand all
            </button>
            <button
              type="button"
              onClick={collapseAll}
              className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-surface text-ink-secondary border border-line hover:text-ink hover:border-brand/40 transition-colors cursor-pointer"
            >
              Collapse all
            </button>
          </div>
        </div>

        <nav
          aria-label="Thorax anatomy sections"
          className="rounded-xl bg-subtle/50 border border-line p-3"
        >
          <div className="flex flex-wrap gap-x-3 gap-y-1.5">
            {THORAX_ANATOMY_SECTIONS.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => jumpToSection(sec.id)}
                className="text-xs sm:text-[13px] font-semibold text-brand-ink hover:underline cursor-pointer text-left"
              >
                {sec.navLabel}
              </button>
            ))}
          </div>
        </nav>
      </div>

      {/* All 17 Collapsible Structured Sections */}
      <div className="space-y-3.5">
        {THORAX_ANATOMY_SECTIONS.map((section) => {
          const isOpen = openIds.has(section.id);
          return (
            <section
              key={section.id}
              id={`thorax-sec-${section.id}`}
              className="rounded-xl border border-line bg-surface overflow-hidden scroll-mt-20"
            >
              <button
                type="button"
                onClick={() => toggleSection(section.id)}
                aria-expanded={isOpen}
                className="w-full text-left px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-subtle/50 transition-colors cursor-pointer border-b border-transparent data-[open=true]:border-line"
                data-open={isOpen}
              >
                <h3 className="font-display text-lg sm:text-xl font-bold text-brand-ink leading-snug">
                  {section.heading}
                </h3>
                <span className="text-amber-700 dark:text-amber-400 shrink-0">
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-5 h-5" aria-hidden="true" />
                  )}
                </span>
              </button>

              {isOpen && (
                <div className="px-4 sm:px-5 py-4 space-y-1">
                  {section.blocks.map((block, bIdx) => (
                    <RenderBlock key={bIdx} block={block} />
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* Study Footer Disclaimer + Back to Top */}
      <footer className="pt-4 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
          {THORAX_ANATOMY_HEADER.footerNote}
        </p>
        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 self-start sm:self-auto px-3 py-1.5 rounded-lg bg-brand text-white text-xs font-semibold hover:opacity-95 transition-opacity cursor-pointer shrink-0 no-print"
          aria-label="Back to top of Thorax notes"
        >
          <ArrowUp className="w-3.5 h-3.5" />
          Top
        </button>
      </footer>
    </div>
  );
}
