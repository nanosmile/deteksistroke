'use client';
import { clsx } from 'clsx';

/**
 * Indikator langkah linear 1-2-3.
 * steps: [{ label }]
 * current: 0-based index
 */
export default function StepIndicator({ steps, current }) {
  return (
    <nav aria-label="Langkah skrining" className="w-full px-2">
      <div className="flex items-center justify-center gap-0">
        {steps.map((step, i) => {
          const state = i < current ? 'done' : i === current ? 'active' : 'pending';
          const isLast = i === steps.length - 1;
          return (
            <div key={i} className="flex items-center">
              {/* Dot */}
              <div className="flex flex-col items-center gap-1">
                <div className={clsx('step-dot', state)}>
                  {state === 'done' ? '✓' : i + 1}
                </div>
                <span className={clsx(
                  'text-small font-medium text-center max-w-[70px] leading-tight',
                  state === 'active' ? 'text-primary' : 'text-muted'
                )}>
                  {step.label}
                </span>
              </div>
              {/* Connector line */}
              {!isLast && (
                <div className={clsx(
                  'h-0.5 w-10 mx-1 mb-5 rounded transition-colors',
                  i < current ? 'bg-primary' : 'bg-border'
                )} />
              )}
            </div>
          );
        })}
      </div>
    </nav>
  );
}
