import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export function AyushLogoEmblem({
  className = 'w-11 h-11',
  surface = 'light',
}: {
  className?: string;
  /** 'light' uses transparent background in light mode & warm ivory crest in dark mode; 'dark' always uses a refined warm-ivory circular crest for crisp readability on deep forest-green surfaces. */
  surface?: 'light' | 'dark';
}) {
  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 overflow-hidden ${
        surface === 'dark'
          ? 'rounded-full bg-[#F7F4EA] ring-1 ring-[#C5A45D]/75 p-[3px]'
          : 'rounded-full bg-transparent dark:bg-[#F7F4EA] dark:ring-1 dark:ring-[#C5A45D]/75 dark:p-[3px]'
      } ${className}`}
    >
      <img
        src="/assets/ayush-universe-emblem.png"
        alt="AYUSH UNIVERSE Emblem"
        decoding="async"
        referrerPolicy="no-referrer"
        className="w-full h-full object-contain"
      />
    </span>
  );
}

export function BrandMark({
  onClick,
  compact = false,
  inverted = false,
  forceDarkInk = false,
  showTagline = false,
}: {
  onClick?: () => void;
  compact?: boolean;
  inverted?: boolean;
  forceDarkInk?: boolean;
  showTagline?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A45D] rounded-lg text-left"
    >
      <AyushLogoEmblem
        surface={inverted ? 'dark' : 'light'}
        className={`transition-transform duration-200 group-hover:scale-[1.03] ${
          compact ? 'w-9 h-9' : 'w-11 h-11 sm:w-12 sm:h-12'
        }`}
      />
      <span
        aria-hidden="true"
        className={`h-7 w-px ${
          inverted
            ? 'bg-[#C5A45D]/45'
            : forceDarkInk
              ? 'bg-[#103D30]/20'
              : 'bg-[#103D30]/20 dark:bg-[#C5A45D]/40'
        }`}
      />
      <span className="flex flex-col leading-[1.08]">
        <span
          className={`font-serif font-bold tracking-[0.07em] transition-colors ${
            inverted
              ? 'text-[#F7F4EA] group-hover:text-[#DFC487]'
              : forceDarkInk
                ? 'text-[#103D30]'
                : 'text-[#103D30] dark:text-[#F7F4EA]'
          } ${compact ? 'text-[14.5px]' : 'text-[15.5px] sm:text-[16.5px]'}`}
        >
          AYUSH
        </span>
        <span
          className={`font-serif font-semibold tracking-[0.11em] ${
            inverted
              ? 'text-[#DFC487]'
              : forceDarkInk
                ? 'text-[#9A7B3B]'
                : 'text-[#9A7B3B] dark:text-[#DFC487]'
          } ${compact ? 'text-[13.5px]' : 'text-[14px] sm:text-[15px]'}`}
        >
          UNIVERSE
        </span>
        {showTagline && (
          <span
            className={`text-[10.5px] font-medium tracking-[0.06em] mt-0.5 ${
              inverted
                ? 'text-white/75'
                : forceDarkInk
                  ? 'text-[#3F5246]'
                  : 'text-ink-secondary'
            }`}
          >
            Learn · Prepare · Excel
          </span>
        )}
      </span>
    </button>
  );
}

export function ThemeToggleButton({
  className = '',
  inverted = false,
}: {
  className?: string;
  inverted?: boolean;
}) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      className={`w-[38px] h-[38px] rounded-full flex items-center justify-center transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E7D4F] ${
        inverted
          ? 'bg-black/25 hover:bg-black/40 border border-white/25 text-white backdrop-blur-md'
          : 'bg-surface hover:bg-subtle border border-line text-ink'
      } ${className}`}
    >
      {isDark ? (
        <Moon className="w-[17px] h-[17px] text-[#EBF07A]" />
      ) : (
        <Sun className={`w-[17px] h-[17px] ${inverted ? 'text-white' : 'text-[#15432B]'}`} />
      )}
    </button>
  );
}
