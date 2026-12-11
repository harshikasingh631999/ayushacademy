import React from 'react';

interface NtetPromptRendererProps {
  prompt: string;
  compact?: boolean;
}

type PromptBlock =
  | { type: 'text'; lines: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] };

function isPipeRow(line: string): boolean {
  const trimmed = line.trim();
  return trimmed.startsWith('|') && trimmed.endsWith('|') && trimmed.length >= 3;
}

function parsePipeCells(line: string): string[] {
  return line
    .trim()
    .slice(1, -1)
    .split('|')
    .map((cell) => cell.trim());
}

function isSeparatorRow(cells: string[]): boolean {
  return cells.length > 0 && cells.every((c) => /^:?-+:?$/.test(c));
}

function parsePromptBlocks(prompt: string): PromptBlock[] {
  const rawLines = prompt.split('\n');
  const blocks: PromptBlock[] = [];
  let i = 0;

  while (i < rawLines.length) {
    if (isPipeRow(rawLines[i])) {
      const tableLines: string[] = [];
      while (i < rawLines.length && isPipeRow(rawLines[i])) {
        tableLines.push(rawLines[i]);
        i += 1;
      }

      const parsedRows = tableLines.map(parsePipeCells).filter((cells) => !isSeparatorRow(cells));
      if (parsedRows.length >= 2) {
        blocks.push({
          type: 'table',
          headers: parsedRows[0],
          rows: parsedRows.slice(1),
        });
      } else {
        blocks.push({ type: 'text', lines: tableLines });
      }
    } else {
      const textLines: string[] = [];
      while (i < rawLines.length && !isPipeRow(rawLines[i])) {
        textLines.push(rawLines[i]);
        i += 1;
      }
      if (textLines.some((l) => l.trim().length > 0)) {
        blocks.push({ type: 'text', lines: textLines });
      }
    }
  }

  return blocks;
}

/**
 * Renders structured NTET MCQ prompts cleanly, turning pipe-delimited
 * Match List-I / List-II tables into accessible bordered HTML tables
 * while preserving exact line breaks and statement lists.
 */
export const NtetPromptRenderer: React.FC<NtetPromptRendererProps> = ({
  prompt,
  compact = false,
}) => {
  const blocks = parsePromptBlocks(prompt);

  return (
    <div className={compact ? 'space-y-3' : 'space-y-4'}>
      {blocks.map((block, blockIdx) => {
        if (block.type === 'table') {
          return (
            <div
              key={blockIdx}
              className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700"
            >
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#0F2744]/8 dark:bg-slate-800/90 border-b border-slate-200 dark:border-slate-700">
                    {block.headers.map((header, hIdx) => (
                      <th
                        key={hIdx}
                        className="px-3.5 py-2.5 text-xs sm:text-sm font-bold text-[#0F2744] dark:text-amber-300 border-r last:border-r-0 border-slate-200 dark:border-slate-700"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-950/50">
                  {block.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="align-top">
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className="px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200 border-r last:border-r-0 border-slate-200 dark:border-slate-800 leading-relaxed"
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        return (
          <p
            key={blockIdx}
            className={`${
              compact ? 'text-sm sm:text-base' : 'text-base sm:text-lg'
            } font-medium text-slate-900 dark:text-slate-100 leading-relaxed whitespace-pre-line`}
          >
            {block.lines.join('\n').trim()}
          </p>
        );
      })}
    </div>
  );
};
