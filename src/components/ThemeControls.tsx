import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export function BrandMark({
  onClick,
  compact = false,
  inverted = false,
  forceDarkInk = false,
}: {
  onClick?: () => void;
  compact?: boolean;
  inverted?: boolean;
  forceDarkInk?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-deep rounded-xl"
    >
      <span
        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${
          inverted
            ? 'bg-white text-[#1B1A18]'
            : forceDarkInk
              ? 'bg-[#1B1A18] text-lime-accent'
              : 'bg-[#1B1A18] dark:bg-lime-accent text-lime-accent dark:text-[#1B1A18]'
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 5.5v13" />
          <path d="M7.5 11.5C7.5 8 10 6 12 5.5c2 .5 4.5 2.5 4.5 6 0 2.8-2 4.5-4.5 5-2.5-.5-4.5-2.2-4.5-5z" />
        </svg>
      </span>
      <span
        className={`font-display font-semibold tracking-[-0.03em] transition-colors ${
          inverted ? 'text-white' : forceDarkInk ? 'text-[#1B1A18]' : 'text-ink'
        } ${compact ? 'text-[16px]' : 'text-[18px]'}`}
      >
        AYUSH Universe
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
      className={`w-[39px] h-[39px] rounded-[12px] flex items-center justify-center transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-deep ${
        inverted
          ? 'bg-black/25 hover:bg-black/40 border border-white/25 text-white backdrop-blur-md'
          : 'bg-surface hover:bg-subtle border border-line text-ink'
      } ${className}`}
    >
      {isDark ? (
        <Moon className="w-[17px] h-[17px] text-lime-accent" />
      ) : (
        <Sun className={`w-[17px] h-[17px] ${inverted ? 'text-white' : 'text-[#1B1A18]'}`} />
      )}
    </button>
  );
}
