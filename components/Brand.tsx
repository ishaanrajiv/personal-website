import { MARK } from '@/lib/mark';

interface BrandProps {
  className?: string;
}

/**
 * The bare "ir" mark: navy pieces (cream in dark mode) with the i's dot in Sky. The colours are
 * CSS variables, which only resolve in `style`.
 */
export function Mark({ className }: BrandProps) {
  return (
    <svg viewBox={MARK.viewBox} className={className} aria-hidden="true">
      <circle {...MARK.dot} style={{ fill: 'var(--mark-dot)' }} />
      <rect {...MARK.stem} style={{ fill: 'var(--lit)' }} />
      <path
        d={MARK.hook.d}
        fill="none"
        strokeWidth={MARK.hook.strokeWidth}
        strokeLinecap="round"
        opacity={MARK.hook.opacity}
        style={{ stroke: 'var(--lit)' }}
      />
    </svg>
  );
}

/** "Ishaan Rajiv" in Geist Medium, tracked −0.025em as in the shared design language. */
export function Wordmark({ className }: BrandProps) {
  return (
    <span className={`font-medium tracking-[-0.025em] ${className ?? ''}`}>
      Ishaan Rajiv
    </span>
  );
}
