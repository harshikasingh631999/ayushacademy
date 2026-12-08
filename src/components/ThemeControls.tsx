import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export function BrandMark({
  onClick,
  compact = false,
}: {
  onClick?: () => void;
  compact?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-lg"
    >
      <span className="w-8 h-8 rounded-xl bg-brand text-white flex items-center justify-center shadow-xs shrink-0">
        <svg
          viewBox="0 0 24 24"
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="8.5" strokeOpacity="0.45" />
          <path d="M12 6.5v11" />
          <path d="M8.5 10.5L12 6.5l3.5 4" />
          <circle cx="12" cy="14" r="2" fill="currentColor" stroke="none" />
        </svg>
      </span>
      <span
        className={`font-display font-bold tracking-tight text-brand-ink dark:text-ink group-hover:text-brand transition-colors ${
          compact ? 'text-base' : 'text-lg sm:text-xl'
        }`}
      >
        AYUSH Academy
      </span>
    </button>
  );
}

export function ThemeToggleButton({ className = '' }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      className={`w-10 h-10 rounded-full bg-surface border border-line hover:border-brand/50 flex items-center justify-center transition-colors cursor-pointer shrink-0 shadow-xs dark:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${className}`}
    >
      {isDark ? (
        <Moon className="w-[18px] h-[18px] text-indigo-300" />
      ) : (
        <Sun className="w-[18px] h-[18px] text-amber-500" />
      )}
    </button>
  );
}
