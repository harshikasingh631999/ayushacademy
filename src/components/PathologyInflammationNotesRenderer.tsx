import React, { useCallback, useRef, useState } from 'react';
import {
  ArrowUp,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import {
  PATHOLOGY_INFLAMMATION_HEADER,
  PATHOLOGY_INFLAMMATION_SECTIONS,
  type PathologyContentBlock,
  type PathologyDiagramId,
} from '../data/pathologyInflammationNotes';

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

function PathologyDiagram({
  diagramId,
  ariaLabel,
  caption,
}: {
  diagramId: PathologyDiagramId;
  ariaLabel: string;
  caption?: string;
}) {
  return (
    <figure className="my-5 p-4 sm:p-5 rounded-xl bg-subtle/60 border border-line">
      {diagramId === 'acute-inflammation-flowchart' && (
        <svg
          viewBox="0 0 640 520"
          role="img"
          aria-label={ariaLabel}
          className="w-full h-auto max-w-[640px] mx-auto block text-ink"
        >
          <defs>
            <marker
              id="pat-flow-arrow"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M0 0L10 5L0 10z" fill="currentColor" />
            </marker>
          </defs>

          {/* Top nodes */}
          <rect x="210" y="10" width="220" height="34" rx="6" className="fill-surface stroke-line" strokeWidth="1.5" />
          <text x="320" y="31" textAnchor="middle" className="fill-current text-[12px] font-bold">
            Injury or infection
          </text>
          <line x1="320" y1="44" x2="320" y2="66" stroke="currentColor" strokeWidth="1.4" markerEnd="url(#pat-flow-arrow)" />

          <rect x="170" y="68" width="300" height="48" rx="6" className="fill-surface stroke-line" strokeWidth="1.5" />
          <text x="320" y="88" textAnchor="middle" className="fill-current text-[12px] font-bold">
            Mediators released
          </text>
          <text x="320" y="105" textAnchor="middle" className="fill-current text-[10.5px] opacity-75">
            Histamine, PGE2, IL-1, TNF, C5a
          </text>

          {/* Split lines */}
          <path d="M320 116 V134 H165 V152" fill="none" stroke="currentColor" strokeWidth="1.4" markerEnd="url(#pat-flow-arrow)" />
          <path d="M320 134 H475 V152" fill="none" stroke="currentColor" strokeWidth="1.4" markerEnd="url(#pat-flow-arrow)" />

          {/* Left column: Vascular events */}
          {[
            { y: 154, label: 'Vasodilation (red, hot)' },
            { y: 204, label: 'Increased permeability' },
            { y: 254, label: 'Exudate, edema, stasis' },
          ].map((box, i) => (
            <g key={box.label}>
              <rect
                x="40"
                y={box.y}
                width="250"
                height="32"
                rx="6"
                className="fill-emerald-50 dark:fill-emerald-950/50 stroke-emerald-700 dark:stroke-emerald-400"
                strokeWidth="1.4"
              />
              <text
                x="165"
                y={box.y + 20}
                textAnchor="middle"
                className="fill-emerald-900 dark:fill-emerald-200 text-[11.5px] font-semibold"
              >
                {box.label}
              </text>
              {i < 2 && (
                <line
                  x1="165"
                  y1={box.y + 32}
                  x2="165"
                  y2={box.y + 48}
                  stroke="currentColor"
                  strokeWidth="1.4"
                  markerEnd="url(#pat-flow-arrow)"
                />
              )}
            </g>
          ))}

          {/* Right column: Cellular events */}
          {[
            { y: 154, label: 'Margination' },
            { y: 200, label: 'Rolling (selectins)' },
            { y: 246, label: 'Adhesion (integrins)' },
            { y: 292, label: 'Transmigration (PECAM-1)' },
            { y: 338, label: 'Chemotaxis (C5a, LTB4, IL-8)' },
            { y: 384, label: 'Phagocytosis and killing' },
          ].map((box, i) => (
            <g key={box.label}>
              <rect
                x="350"
                y={box.y}
                width="250"
                height="30"
                rx="6"
                className="fill-amber-50 dark:fill-amber-950/45 stroke-amber-800 dark:stroke-amber-400"
                strokeWidth="1.4"
              />
              <text
                x="475"
                y={box.y + 19}
                textAnchor="middle"
                className="fill-amber-950 dark:fill-amber-200 text-[11.5px] font-semibold"
              >
                {box.label}
              </text>
              {i < 5 && (
                <line
                  x1="475"
                  y1={box.y + 30}
                  x2="475"
                  y2={box.y + 44}
                  stroke="currentColor"
                  strokeWidth="1.4"
                  markerEnd="url(#pat-flow-arrow)"
                />
              )}
            </g>
          ))}

          {/* Merge lines to Outcome */}
          <line x1="165" y1="286" x2="165" y2="426" stroke="currentColor" strokeWidth="1.4" markerEnd="url(#pat-flow-arrow)" />
          <line x1="475" y1="414" x2="475" y2="426" stroke="currentColor" strokeWidth="1.4" markerEnd="url(#pat-flow-arrow)" />

          <rect x="40" y="428" width="560" height="30" rx="6" className="fill-surface stroke-line" strokeWidth="1.5" />
          <text x="320" y="447" textAnchor="middle" className="fill-current text-[12px] font-bold">
            Outcome of acute inflammation
          </text>

          {/* 3 Outcomes */}
          {[
            { x: 40, cx: 125, label: 'Resolution' },
            { x: 235, cx: 320, label: 'Abscess or fibrosis' },
            { x: 430, cx: 515, label: 'Chronic inflammation' },
          ].map((o) => (
            <g key={o.label}>
              <line x1={o.cx} y1="458" x2={o.cx} y2="476" stroke="currentColor" strokeWidth="1.4" markerEnd="url(#pat-flow-arrow)" />
              <rect x={o.x} y="478" width="170" height="30" rx="6" className="fill-surface stroke-line" strokeWidth="1.5" />
              <text x={o.cx} y="497" textAnchor="middle" className="fill-current text-[11.5px] font-semibold">
                {o.label}
              </text>
            </g>
          ))}
        </svg>
      )}

      {diagramId === 'acute-inflammation-flowchart' && (
        <div className="mt-3 flex flex-wrap items-center justify-center gap-5 text-xs text-ink-secondary">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-xs border border-emerald-700 dark:border-emerald-400 bg-emerald-50 dark:bg-emerald-950/50" />
            Vascular events (early)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-xs border border-amber-800 dark:border-amber-400 bg-amber-50 dark:bg-amber-950/45" />
            Cellular events (later)
          </span>
        </div>
      )}

      {diagramId === 'leukocyte-recruitment' && (
        <svg
          viewBox="0 0 640 245"
          role="img"
          aria-label={ariaLabel}
          className="w-full h-auto max-w-[640px] mx-auto block text-ink"
        >
          <defs>
            <marker
              id="pat-rec-arrow"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M0 0L10 5L0 10z" fill="currentColor" />
            </marker>
          </defs>

          {/* Step headers */}
          <text x="115" y="18" textAnchor="middle" className="fill-current text-[11px] font-bold">1. Margination</text>
          <text x="115" y="32" textAnchor="middle" className="fill-current text-[9.5px] opacity-75">Cells drift to the edge</text>

          <text x="235" y="18" textAnchor="middle" className="fill-current text-[11px] font-bold">2. Rolling</text>
          <text x="235" y="32" textAnchor="middle" className="fill-current text-[9.5px] opacity-75">Selectins: loose, slow</text>

          <text x="365" y="18" textAnchor="middle" className="fill-current text-[11px] font-bold">3. Firm adhesion</text>
          <text x="365" y="32" textAnchor="middle" className="fill-current text-[9.5px] opacity-75">Integrins + ICAM-1</text>

          <text x="495" y="18" textAnchor="middle" className="fill-current text-[11px] font-bold">4. Transmigration</text>
          <text x="495" y="32" textAnchor="middle" className="fill-current text-[9.5px] opacity-75">Squeeze out, PECAM-1</text>

          {/* Vessel Lumen */}
          <rect x="20" y="48" width="600" height="84" className="fill-rose-100/65 dark:fill-rose-950/30" />
          <text x="28" y="63" className="fill-rose-900 dark:fill-rose-300 text-[10px] font-semibold">
            Blood vessel lumen
          </text>
          <line x1="28" y1="74" x2="88" y2="74" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2" markerEnd="url(#pat-rec-arrow)" />
          <text x="28" y="86" className="fill-current text-[9.5px] opacity-65">Blood flow</text>

          {/* Endothelium band */}
          <rect x="20" y="132" width="600" height="16" className="fill-emerald-100/80 dark:fill-emerald-950/50 stroke-emerald-700 dark:stroke-emerald-400" strokeWidth="1" />
          <text x="28" y="143" className="fill-emerald-900 dark:fill-emerald-200 text-[9.5px] font-semibold">Endothelium</text>

          {/* Tissue band */}
          <rect x="20" y="148" width="600" height="86" className="fill-amber-50/70 dark:fill-amber-950/20" />
          <text x="28" y="163" className="fill-current text-[10px] opacity-70">Tissue</text>

          {/* RBCs */}
          {[
            [170, 96],
            [295, 72],
            [310, 102],
            [425, 74],
            [442, 96],
            [535, 76],
            [565, 104],
          ].map(([cx, cy], idx) => (
            <ellipse key={idx} cx={cx} cy={cy} rx="7" ry="4.5" className="fill-red-600/80 dark:fill-red-400/80" />
          ))}

          {/* 1. Margination leukocyte */}
          <circle cx="115" cy="102" r="13" className="fill-surface stroke-amber-800 dark:stroke-amber-400" strokeWidth="1.6" />
          <circle cx="115" cy="102" r="6.5" className="fill-indigo-700 dark:fill-indigo-400" />

          {/* 2. Rolling leukocyte with selectin pins */}
          <circle cx="235" cy="116" r="13" className="fill-surface stroke-amber-800 dark:stroke-amber-400" strokeWidth="1.6" />
          <circle cx="235" cy="116" r="6.5" className="fill-indigo-700 dark:fill-indigo-400" />
          {[220, 230, 240, 250].map((x) => (
            <g key={x}>
              <line x1={x} y1="127" x2={x} y2="132" className="stroke-emerald-700 dark:stroke-emerald-400" strokeWidth="1.5" />
              <circle cx={x} cy="126" r="2" className="fill-emerald-700 dark:fill-emerald-400" />
            </g>
          ))}

          {/* 3. Firm adhesion flattened leukocyte */}
          <ellipse cx="365" cy="120" rx="18" ry="11" className="fill-surface stroke-amber-800 dark:stroke-amber-400" strokeWidth="1.8" />
          <ellipse cx="365" cy="120" rx="8" ry="5" className="fill-indigo-700 dark:fill-indigo-400" />
          <line x1="352" y1="131" x2="378" y2="131" className="stroke-emerald-700 dark:stroke-emerald-400" strokeWidth="2.5" />

          {/* 4. Transmigration squeezing through endothelium */}
          <ellipse cx="495" cy="140" rx="10" ry="18" className="fill-surface stroke-amber-800 dark:stroke-amber-400" strokeWidth="1.6" />
          <ellipse cx="495" cy="140" rx="5" ry="9" className="fill-indigo-700 dark:fill-indigo-400" />

          {/* 5. Chemotaxis in tissue */}
          <circle cx="545" cy="186" r="13" className="fill-surface stroke-amber-800 dark:stroke-amber-400" strokeWidth="1.6" />
          <circle cx="545" cy="186" r="6.5" className="fill-indigo-700 dark:fill-indigo-400" />
          <line x1="561" y1="188" x2="588" y2="195" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#pat-rec-arrow)" />

          {/* Microbes / chemoattractant target */}
          <circle cx="602" cy="188" r="3.5" className="fill-emerald-700 dark:fill-emerald-400" />
          <circle cx="611" cy="197" r="3.5" className="fill-emerald-700 dark:fill-emerald-400" />
          <circle cx="598" cy="202" r="3.5" className="fill-emerald-700 dark:fill-emerald-400" />
          <circle cx="608" cy="209" r="3.5" className="fill-emerald-700 dark:fill-emerald-400" />

          <text x="530" y="216" textAnchor="middle" className="fill-current text-[11px] font-bold">5. Chemotaxis</text>
          <text x="530" y="229" textAnchor="middle" className="fill-current text-[9.5px] opacity-75">Follows C5a, IL-8, LTB4</text>
        </svg>
      )}

      {diagramId === 'arachidonic-acid-pathway' && (
        <svg
          viewBox="0 0 640 365"
          role="img"
          aria-label={ariaLabel}
          className="w-full h-auto max-w-[640px] mx-auto block text-ink"
        >
          <defs>
            <marker
              id="pat-aa-arrow"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M0 0L10 5L0 10z" fill="currentColor" />
            </marker>
          </defs>

          <rect x="200" y="8" width="240" height="32" rx="6" className="fill-surface stroke-line" strokeWidth="1.5" />
          <text x="320" y="28" textAnchor="middle" className="fill-current text-[12px] font-bold">
            Membrane phospholipids
          </text>

          <line x1="320" y1="40" x2="320" y2="76" stroke="currentColor" strokeWidth="1.4" markerEnd="url(#pat-aa-arrow)" />
          <text x="332" y="57" className="fill-current text-[10.5px] font-bold">Phospholipase A2</text>
          <text x="332" y="70" className="fill-rose-700 dark:fill-rose-400 text-[9.5px]">(blocked by corticosteroids)</text>

          <rect x="200" y="78" width="240" height="34" rx="6" className="fill-amber-50 dark:fill-amber-950/45 stroke-amber-700 dark:stroke-amber-400" strokeWidth="1.5" />
          <text x="320" y="99" textAnchor="middle" className="fill-current text-[12px] font-bold">
            Arachidonic acid
          </text>

          {/* 3-way split */}
          <path d="M320 112 V126 H105 V142" fill="none" stroke="currentColor" strokeWidth="1.4" markerEnd="url(#pat-aa-arrow)" />
          <line x1="320" y1="126" x2="320" y2="142" stroke="currentColor" strokeWidth="1.4" markerEnd="url(#pat-aa-arrow)" />
          <path d="M320 126 H535 V142" fill="none" stroke="currentColor" strokeWidth="1.4" markerEnd="url(#pat-aa-arrow)" />

          {/* Column 1: COX */}
          <rect x="15" y="144" width="180" height="46" rx="6" className="fill-emerald-50 dark:fill-emerald-950/50 stroke-emerald-700 dark:stroke-emerald-400" strokeWidth="1.4" />
          <text x="105" y="164" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[11.5px] font-bold">Cyclooxygenase</text>
          <text x="105" y="180" textAnchor="middle" className="fill-current text-[9.5px] opacity-80">Blocked by aspirin, NSAIDs</text>
          <line x1="105" y1="190" x2="105" y2="216" stroke="currentColor" strokeWidth="1.4" markerEnd="url(#pat-aa-arrow)" />

          <rect x="15" y="218" width="180" height="46" rx="6" className="fill-emerald-50 dark:fill-emerald-950/50 stroke-emerald-700 dark:stroke-emerald-400" strokeWidth="1.4" />
          <text x="105" y="237" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[11.5px] font-bold">Prostaglandins</text>
          <text x="105" y="253" textAnchor="middle" className="fill-current text-[9.5px] opacity-85">PGE2, PGD2, PGI2, TXA2</text>
          <line x1="105" y1="264" x2="105" y2="288" stroke="currentColor" strokeWidth="1.4" markerEnd="url(#pat-aa-arrow)" />

          <rect x="15" y="290" width="180" height="64" rx="6" className="fill-surface stroke-line" strokeWidth="1.2" />
          <text x="25" y="309" className="fill-current text-[10px]">PGE2: pain, fever, dilation</text>
          <text x="25" y="325" className="fill-current text-[10px]">PGI2: dilation, anti-platelet</text>
          <text x="25" y="341" className="fill-current text-[10px]">TXA2: clumping, constriction</text>

          {/* Column 2: 5-LOX */}
          <rect x="230" y="144" width="180" height="46" rx="6" className="fill-amber-50 dark:fill-amber-950/45 stroke-amber-800 dark:stroke-amber-400" strokeWidth="1.4" />
          <text x="320" y="164" textAnchor="middle" className="fill-amber-950 dark:fill-amber-200 text-[11.5px] font-bold">5-Lipoxygenase</text>
          <text x="320" y="180" textAnchor="middle" className="fill-current text-[9.5px] opacity-80">Blocked by zileuton</text>
          <line x1="320" y1="190" x2="320" y2="216" stroke="currentColor" strokeWidth="1.4" markerEnd="url(#pat-aa-arrow)" />

          <rect x="230" y="218" width="180" height="46" rx="6" className="fill-amber-50 dark:fill-amber-950/45 stroke-amber-800 dark:stroke-amber-400" strokeWidth="1.4" />
          <text x="320" y="237" textAnchor="middle" className="fill-amber-950 dark:fill-amber-200 text-[11.5px] font-bold">Leukotrienes</text>
          <text x="320" y="253" textAnchor="middle" className="fill-current text-[9.5px] opacity-85">LTB4, LTC4, LTD4, LTE4</text>
          <line x1="320" y1="264" x2="320" y2="288" stroke="currentColor" strokeWidth="1.4" markerEnd="url(#pat-aa-arrow)" />

          <rect x="230" y="290" width="180" height="64" rx="6" className="fill-surface stroke-line" strokeWidth="1.2" />
          <text x="240" y="309" className="fill-current text-[10px]">LTB4: neutrophil chemotaxis</text>
          <text x="240" y="325" className="fill-current text-[10px]">LTC4, D4, E4: bronchospasm,</text>
          <text x="240" y="341" className="fill-current text-[10px]">constriction, leakage</text>

          {/* Column 3: 15-LOX */}
          <rect x="445" y="144" width="180" height="46" rx="6" className="fill-surface stroke-line" strokeWidth="1.4" />
          <text x="535" y="164" textAnchor="middle" className="fill-current text-[11.5px] font-bold">15-Lipoxygenase</text>
          <text x="535" y="180" textAnchor="middle" className="fill-current text-[9.5px] opacity-80">(with 5-LOX, cell to cell)</text>
          <line x1="535" y1="190" x2="535" y2="216" stroke="currentColor" strokeWidth="1.4" markerEnd="url(#pat-aa-arrow)" />

          <rect x="445" y="218" width="180" height="46" rx="6" className="fill-surface stroke-line" strokeWidth="1.4" />
          <text x="535" y="237" textAnchor="middle" className="fill-current text-[11.5px] font-bold">Lipoxins</text>
          <text x="535" y="253" textAnchor="middle" className="fill-current text-[9.5px] opacity-85">LXA4, LXB4</text>
          <line x1="535" y1="264" x2="535" y2="288" stroke="currentColor" strokeWidth="1.4" markerEnd="url(#pat-aa-arrow)" />

          <rect x="445" y="290" width="180" height="64" rx="6" className="fill-surface stroke-line" strokeWidth="1.2" />
          <text x="455" y="309" className="fill-current text-[10px]">Anti-inflammatory:</text>
          <text x="455" y="325" className="fill-current text-[10px]">stop neutrophil entry and</text>
          <text x="455" y="341" className="fill-current text-[10px]">help resolution</text>
        </svg>
      )}

      {diagramId === 'know-your-cells' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 py-1 text-center">
          {/* Neutrophil */}
          <div className="flex flex-col items-center gap-1.5">
            <svg viewBox="0 0 80 80" className="w-16 h-16" aria-hidden="true">
              <circle cx="40" cy="40" r="32" className="fill-rose-100/75 dark:fill-rose-950/35 stroke-amber-800 dark:stroke-amber-400" strokeWidth="1.5" />
              <circle cx="29" cy="34" r="7.5" className="fill-indigo-700 dark:fill-indigo-400" />
              <circle cx="43" cy="29" r="7" className="fill-indigo-700 dark:fill-indigo-400" />
              <circle cx="52" cy="41" r="7" className="fill-indigo-700 dark:fill-indigo-400" />
              <circle cx="41" cy="51" r="7" className="fill-indigo-700 dark:fill-indigo-400" />
            </svg>
            <p className="text-xs font-bold text-ink">Neutrophil</p>
            <p className="text-[11px] text-ink-secondary">3-5 lobed nucleus</p>
          </div>

          {/* Eosinophil */}
          <div className="flex flex-col items-center gap-1.5">
            <svg viewBox="0 0 80 80" className="w-16 h-16" aria-hidden="true">
              <circle cx="40" cy="40" r="32" className="fill-orange-100/80 dark:fill-orange-950/40 stroke-orange-700 dark:stroke-orange-400" strokeWidth="1.5" />
              {[
                [24, 24], [38, 19], [52, 23], [60, 36], [56, 52], [44, 60], [28, 56], [20, 44], [35, 50], [47, 50],
              ].map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r="3.5" className="fill-orange-600 dark:fill-orange-400" />
              ))}
              <circle cx="31" cy="38" r="8" className="fill-indigo-700 dark:fill-indigo-400" />
              <circle cx="49" cy="38" r="8" className="fill-indigo-700 dark:fill-indigo-400" />
              <path d="M36 42 Q40 46 44 42" fill="none" className="stroke-indigo-700 dark:stroke-indigo-400" strokeWidth="2.5" />
            </svg>
            <p className="text-xs font-bold text-ink">Eosinophil</p>
            <p className="text-[11px] text-ink-secondary">2 lobes, red granules</p>
          </div>

          {/* Lymphocyte */}
          <div className="flex flex-col items-center gap-1.5">
            <svg viewBox="0 0 80 80" className="w-16 h-16" aria-hidden="true">
              <circle cx="40" cy="40" r="26" className="fill-sky-100/80 dark:fill-sky-950/40 stroke-teal-700 dark:stroke-teal-400" strokeWidth="1.5" />
              <circle cx="40" cy="40" r="21" className="fill-indigo-700 dark:fill-indigo-400" />
            </svg>
            <p className="text-xs font-bold text-ink">Lymphocyte</p>
            <p className="text-[11px] text-ink-secondary">round dark nucleus</p>
          </div>

          {/* Plasma cell */}
          <div className="flex flex-col items-center gap-1.5">
            <svg viewBox="0 0 80 80" className="w-16 h-16" aria-hidden="true">
              <ellipse cx="40" cy="40" rx="34" ry="26" className="fill-indigo-200/80 dark:fill-indigo-950/60 stroke-indigo-700 dark:stroke-indigo-400" strokeWidth="1.5" />
              <circle cx="24" cy="40" r="7.5" className="fill-surface" />
              <circle cx="51" cy="40" r="14" className="fill-indigo-800 dark:fill-indigo-400" />
              {[0, 60, 120, 180, 240, 300].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                return (
                  <circle
                    key={deg}
                    cx={51 + Math.cos(rad) * 8.5}
                    cy={40 + Math.sin(rad) * 8.5}
                    r="2.2"
                    className="fill-surface"
                  />
                );
              })}
              <circle cx="51" cy="40" r="2.2" className="fill-surface" />
            </svg>
            <p className="text-xs font-bold text-ink">Plasma cell</p>
            <p className="text-[11px] text-ink-secondary">clock-face nucleus</p>
          </div>

          {/* Macrophage */}
          <div className="flex flex-col items-center gap-1.5">
            <svg viewBox="0 0 80 80" className="w-16 h-16" aria-hidden="true">
              <circle cx="40" cy="40" r="34" className="fill-rose-100/75 dark:fill-rose-950/35 stroke-rose-800 dark:stroke-rose-400" strokeWidth="1.5" />
              <path
                d="M36 22 C22 22 18 35 18 42 C18 52 24 58 34 58 C42 58 44 50 38 46 C33 43 34 36 40 33 C45 30 43 22 36 22 Z"
                className="fill-indigo-700 dark:fill-indigo-400"
              />
              <circle cx="56" cy="30" r="4" fill="none" className="stroke-rose-800/70 dark:stroke-rose-300/70" strokeWidth="1.2" />
              <circle cx="59" cy="46" r="4.5" fill="none" className="stroke-rose-800/70 dark:stroke-rose-300/70" strokeWidth="1.2" />
              <circle cx="48" cy="56" r="3.5" fill="none" className="stroke-rose-800/70 dark:stroke-rose-300/70" strokeWidth="1.2" />
            </svg>
            <p className="text-xs font-bold text-ink">Macrophage</p>
            <p className="text-[11px] text-ink-secondary">kidney nucleus, big</p>
          </div>

          {/* Mast cell */}
          <div className="flex flex-col items-center gap-1.5">
            <svg viewBox="0 0 80 80" className="w-16 h-16" aria-hidden="true">
              <circle cx="40" cy="40" r="30" className="fill-purple-100/70 dark:fill-purple-950/35 stroke-purple-700 dark:stroke-purple-400" strokeWidth="1.5" />
              <circle cx="40" cy="40" r="9" className="fill-indigo-600/50 dark:fill-indigo-400/50" />
              {[
                [26, 28], [35, 20], [49, 24], [58, 34], [54, 48], [43, 56], [30, 52], [22, 42], [32, 36], [48, 36], [42, 46],
              ].map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r="3.2" className="fill-purple-800 dark:fill-purple-300" />
              ))}
            </svg>
            <p className="text-xs font-bold text-ink">Mast cell</p>
            <p className="text-[11px] text-ink-secondary">purple granules</p>
          </div>
        </div>
      )}

      {diagramId === 'granuloma-schematic' && (
        <svg
          viewBox="0 0 600 280"
          role="img"
          aria-label={ariaLabel}
          className="w-full h-auto max-w-[600px] mx-auto block text-ink"
        >
          {/* Concentric layers */}
          <circle cx="170" cy="140" r="126" className="fill-slate-100/70 dark:fill-slate-900/40 stroke-line" strokeWidth="1.4" />
          <circle cx="170" cy="140" r="110" className="fill-indigo-50/75 dark:fill-indigo-950/30 stroke-indigo-400/70" strokeWidth="1.4" />
          <circle cx="170" cy="140" r="90" className="fill-rose-50/80 dark:fill-rose-950/30 stroke-amber-700/70" strokeWidth="1.4" />
          <circle cx="170" cy="140" r="52" className="fill-amber-100/85 dark:fill-amber-900/40 stroke-amber-700 dark:stroke-amber-400" strokeWidth="1.5" />

          <text x="170" y="144" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[12px] font-bold">
            Caseation
          </text>

          {/* Epithelioid cell nuclei in middle ring */}
          {[0, 35, 70, 105, 140, 175, 210, 245, 280, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <circle
                key={deg}
                cx={170 + Math.cos(rad) * 70}
                cy={140 + Math.sin(rad) * 70}
                r="4"
                className="fill-amber-800 dark:fill-amber-400"
              />
            );
          })}

          {/* Langhans giant cell (horseshoe nuclei) */}
          <circle cx="222" cy="96" r="19" className="fill-rose-100 dark:fill-rose-950/70 stroke-amber-800 dark:stroke-amber-400" strokeWidth="1.4" />
          {[-150, -125, -100, -75, -50, -25, 0].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <circle
                key={deg}
                cx={222 + Math.cos(rad) * 12}
                cy={96 + Math.sin(rad) * 12}
                r="3"
                className="fill-amber-900 dark:fill-amber-300"
              />
            );
          })}

          {/* Lymphocyte rim */}
          {Array.from({ length: 18 }).map((_, i) => {
            const rad = ((i * 20) * Math.PI) / 180;
            return (
              <circle
                key={i}
                cx={170 + Math.cos(rad) * 100}
                cy={140 + Math.sin(rad) * 100}
                r="4.2"
                className="fill-indigo-700 dark:fill-indigo-400"
              />
            );
          })}

          {/* Outer fibroblasts (tangential dashes) */}
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = i * 30;
            const rad = (angle * Math.PI) / 180;
            const cx = 170 + Math.cos(rad) * 118;
            const cy = 140 + Math.sin(rad) * 118;
            return (
              <line
                key={i}
                x1={cx - Math.sin(rad) * 6}
                y1={cy + Math.cos(rad) * 6}
                x2={cx + Math.sin(rad) * 6}
                y2={cy - Math.cos(rad) * 6}
                stroke="currentColor"
                strokeOpacity="0.6"
                strokeWidth="2"
                strokeLinecap="round"
              />
            );
          })}

          {/* Callout lines & labels */}
          <line x1="255" y1="62" x2="345" y2="52" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1" />
          <text x="352" y="56" className="fill-current text-[11px]">Rim of lymphocytes (T cells)</text>

          <line x1="241" y1="96" x2="345" y2="96" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1" />
          <text x="352" y="100" className="fill-current text-[11px]">Langhans giant cell (nuclei in a horseshoe)</text>

          <line x1="240" y1="140" x2="345" y2="140" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1" />
          <text x="352" y="144" className="fill-current text-[11px]">Epithelioid cells (activated macrophages)</text>

          <line x1="185" y1="122" x2="345" y2="184" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1" />
          <text x="352" y="188" className="fill-current text-[11px]">Central caseous necrosis (in TB)</text>

          <line x1="230" y1="242" x2="345" y2="232" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1" />
          <text x="352" y="236" className="fill-current text-[11px]">Fibroblasts and scar tissue (outer rim)</text>
        </svg>
      )}

      {diagramId === 'acute-vs-chronic-microscope' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-line bg-rose-50/50 dark:bg-rose-950/20 p-3">
            <p className="text-xs font-bold text-ink text-center mb-2">
              Acute: neutrophils, edema, congested vessel
            </p>
            <svg viewBox="0 0 280 155" className="w-full h-auto" aria-hidden="true">
              {/* Congested vessel */}
              <circle cx="72" cy="80" r="28" className="fill-surface stroke-emerald-700 dark:stroke-emerald-400" strokeWidth="1.6" />
              {[
                [64, 70], [79, 68], [62, 84], [74, 82], [86, 84], [69, 94],
              ].map(([x, y], i) => (
                <ellipse key={i} cx={x} cy={y} rx="5.5" ry="3.8" className="fill-red-600/85 dark:fill-red-400/85" />
              ))}
              {/* Multi-lobed neutrophils */}
              {[
                [40, 32], [116, 40], [160, 26], [228, 36], [250, 56], [134, 72], [192, 66],
                [242, 92], [118, 118], [176, 112], [220, 126], [34, 126], [64, 134],
              ].map(([x, y], i) => (
                <g key={i}>
                  <circle cx={x} cy={y} r="3.5" className="fill-indigo-700 dark:fill-indigo-400" />
                  <circle cx={x + 5} cy={y - 2} r="3.2" className="fill-indigo-700 dark:fill-indigo-400" />
                  <circle cx={x + 4} cy={y + 4} r="3.2" className="fill-indigo-700 dark:fill-indigo-400" />
                </g>
              ))}
            </svg>
          </div>

          <div className="rounded-xl border border-line bg-rose-50/50 dark:bg-rose-950/20 p-3">
            <p className="text-xs font-bold text-ink text-center mb-2">
              Chronic: lymphocytes, plasma cells, fibrosis
            </p>
            <svg viewBox="0 0 280 155" className="w-full h-auto" aria-hidden="true">
              {/* Fibrosis collagen strands */}
              {[32, 74, 116, 158, 200, 242].map((x) => (
                <line
                  key={x}
                  x1={x}
                  y1="14"
                  x2={x - 18}
                  y2="142"
                  className="stroke-rose-400/60 dark:stroke-rose-500/40"
                  strokeWidth="1.6"
                />
              ))}
              {/* Round lymphocytes */}
              {[
                [38, 34], [52, 46], [88, 28], [108, 62], [132, 48], [170, 34], [202, 46],
                [246, 36], [252, 74], [224, 96], [196, 118], [150, 126], [116, 112],
                [66, 122], [30, 96], [164, 82],
              ].map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r="4.5" className="fill-indigo-700 dark:fill-indigo-400" />
              ))}
              {/* Plasma cells / macrophages */}
              {[
                [46, 70], [100, 102], [148, 70], [206, 78], [234, 48],
              ].map(([x, y], i) => (
                <g key={i}>
                  <ellipse cx={x} cy={y} rx="9" ry="7.5" className="fill-surface stroke-amber-800 dark:stroke-amber-400" strokeWidth="1.2" />
                  <circle cx={x + 2} cy={y} r="4" className="fill-indigo-800 dark:fill-indigo-400" />
                </g>
              ))}
            </svg>
          </div>
        </div>
      )}

      {caption && (
        <figcaption className="text-center text-xs text-ink-secondary italic mt-2.5">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

function RenderBlock({ block }: { block: PathologyContentBlock }) {
  switch (block.type) {
    case 'subheading':
      return (
        <h4 className="font-display text-base sm:text-lg font-bold text-brand-ink mt-5 mb-2 first:mt-1">
          {block.text}
        </h4>
      );

    case 'minorHeading':
      return (
        <h5 className="text-sm sm:text-[15px] font-bold text-ink mt-4 mb-1.5">
          {block.text}
        </h5>
      );

    case 'paragraph':
      return (
        <p
          className={`text-sm sm:text-[15px] leading-[1.7] text-ink my-2.5 ${
            block.italic ? 'italic text-ink-secondary' : ''
          }`}
        >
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
              <tr className="bg-[#163E31] text-white dark:bg-[#1A4B3B]">
                {block.headers.map((head, idx) => (
                  <th
                    key={idx}
                    className="px-3 py-2.5 font-semibold border-b border-r last:border-r-0 border-white/15 align-top"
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
                  className={rIdx % 2 === 1 ? 'bg-subtle/45' : 'bg-surface'}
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

    case 'callout': {
      const isTrick = block.variant === 'trick';
      const boxCls = isTrick
        ? 'bg-emerald-50/85 dark:bg-emerald-950/35 border-emerald-300/80 dark:border-emerald-700/60'
        : 'bg-emerald-50/75 dark:bg-emerald-950/30 border-emerald-300/75 dark:border-emerald-700/55';
      return (
        <div className={`my-3.5 p-3.5 sm:p-4 rounded-xl border ${boxCls} flex items-start gap-2.5`}>
          {isTrick ? (
            <Lightbulb className="w-4 h-4 text-emerald-700 dark:text-emerald-300 shrink-0 mt-0.5" />
          ) : (
            <Sparkles className="w-4 h-4 text-emerald-700 dark:text-emerald-300 shrink-0 mt-0.5" />
          )}
          <div className="min-w-0 text-sm leading-relaxed text-ink">
            {block.title && (
              <p className="font-bold text-xs sm:text-sm text-emerald-900 dark:text-emerald-200 mb-0.5">
                {block.title}
              </p>
            )}
            <p>{renderRichInline(block.body)}</p>
          </div>
        </div>
      );
    }

    case 'mnemonics':
      return (
        <div className="space-y-2.5 my-3">
          {block.items.map((item, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl bg-amber-50/85 dark:bg-amber-950/30 border border-amber-300/80 dark:border-amber-700/55 text-sm leading-relaxed text-ink"
            >
              <p className="font-bold text-amber-950 dark:text-amber-200 mb-0.5">
                {item.title}
              </p>
              <p>{renderRichInline(item.body)}</p>
            </div>
          ))}
        </div>
      );

    case 'diagram':
      return (
        <PathologyDiagram
          diagramId={block.diagramId}
          ariaLabel={block.ariaLabel}
          caption={block.caption}
        />
      );

    case 'mcqs':
      return (
        <div className="space-y-4 my-3">
          <div className="space-y-3.5">
            {block.items.map((q) => (
              <div
                key={q.number}
                className="p-3.5 sm:p-4 rounded-xl bg-subtle/40 border border-line space-y-2"
              >
                <p className="text-sm sm:text-[15px] text-ink leading-relaxed">
                  <strong className="font-bold text-ink mr-1">Q{q.number}.</strong>
                  {q.question}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs sm:text-sm text-ink-secondary">
                  {q.options.map((opt, oIdx) => (
                    <p key={oIdx} className="leading-snug">
                      {opt}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-emerald-50/85 dark:bg-emerald-950/35 border border-emerald-300/80 dark:border-emerald-700/60 text-xs sm:text-sm text-ink leading-relaxed">
            <strong className="font-bold text-emerald-900 dark:text-emerald-200">Answers: </strong>
            <span className="tabular-nums">{block.answersText}</span>
          </div>
        </div>
      );
  }
}

export function PathologyInflammationNotesRenderer() {
  const topRef = useRef<HTMLDivElement | null>(null);
  const [openIds, setOpenIds] = useState<Set<string>>(
    () => new Set(PATHOLOGY_INFLAMMATION_SECTIONS.map((s) => s.id))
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
    setOpenIds(new Set(PATHOLOGY_INFLAMMATION_SECTIONS.map((s) => s.id)));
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
      const target = document.getElementById(`pat-inf-sec-${id}`);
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
      <div className="rounded-xl bg-[#163E31] text-[#F3EFE3] p-4 sm:p-5 border border-[#245A48]">
        <p className="text-xs text-[#D5E6DC] font-medium mb-1">
          BHMS 2nd Professional · Pathology &amp; Microbiology · Unit I — General Pathology
        </p>
        <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-tight">
          {PATHOLOGY_INFLAMMATION_HEADER.title}
        </h3>
        <p className="text-xs sm:text-sm text-[#D5E6DC] mt-1">
          {PATHOLOGY_INFLAMMATION_HEADER.subtitle}
        </p>
      </div>

      {/* What you will learn */}
      <div className="rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-300/80 dark:border-emerald-700/60 px-4 py-3 text-xs sm:text-sm text-ink leading-relaxed flex items-start gap-2.5">
        <BookOpen className="w-4 h-4 text-emerald-700 dark:text-emerald-300 shrink-0 mt-0.5" />
        <p>
          <strong className="font-semibold text-ink">What you will learn: </strong>
          {PATHOLOGY_INFLAMMATION_HEADER.whatYouWillLearn}
        </p>
      </div>

      {/* 30-second summary table */}
      <div className="space-y-2">
        <h4 className="font-display text-base sm:text-lg font-bold text-brand-ink">
          {PATHOLOGY_INFLAMMATION_HEADER.summaryTable.heading}
        </h4>
        <RenderBlock
          block={{
            type: 'table',
            headers: PATHOLOGY_INFLAMMATION_HEADER.summaryTable.headers,
            rows: PATHOLOGY_INFLAMMATION_HEADER.summaryTable.rows,
          }}
        />
        <p className="text-xs italic text-ink-secondary leading-relaxed">
          {PATHOLOGY_INFLAMMATION_HEADER.disclaimer}
        </p>
      </div>

      {/* Expand/Collapse Controls + Section Jump Nav */}
      <div className="space-y-3 no-print">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-mono text-ink-secondary tabular-nums">
            {openIds.size} of {PATHOLOGY_INFLAMMATION_SECTIONS.length} sections expanded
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
          aria-label="Pathology inflammation sections"
          className="rounded-xl bg-subtle/50 border border-line p-3"
        >
          <div className="flex flex-wrap gap-x-3.5 gap-y-1.5">
            {PATHOLOGY_INFLAMMATION_SECTIONS.map((sec) => (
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

      {/* All 14 Structured Sections */}
      <div className="space-y-3.5">
        {PATHOLOGY_INFLAMMATION_SECTIONS.map((section) => {
          const isOpen = openIds.has(section.id);
          return (
            <section
              key={section.id}
              id={`pat-inf-sec-${section.id}`}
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
                <span className="text-brand-ink shrink-0">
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

      {/* Footer + Back to Top */}
      <footer className="pt-4 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs text-ink-secondary leading-relaxed">
          {PATHOLOGY_INFLAMMATION_HEADER.disclaimer}
        </p>
        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 self-start sm:self-auto px-3 py-1.5 rounded-lg bg-brand text-white text-xs font-semibold hover:opacity-95 transition-opacity cursor-pointer shrink-0 no-print"
          aria-label="Back to top of Pathology notes"
        >
          <ArrowUp className="w-3.5 h-3.5" />
          Top
        </button>
      </footer>
    </div>
  );
}
