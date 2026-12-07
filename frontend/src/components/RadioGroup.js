'use client';
import { clsx } from 'clsx';

/**
 * Grup radio button besar untuk lansia.
 * options: [{ value, label, icon }]
 */
export default function RadioGroup({ label, name, options, value, onChange, required = false, icon = null }) {
  return (
    <fieldset className="flex flex-col gap-2 w-full">
      <legend className="font-semibold text-body text-text flex items-center gap-2 mb-1">
        {icon && <span className="text-xl">{icon}</span>}
        {label}
        {required && <span className="text-error-text" aria-hidden="true">*</span>}
      </legend>
      <div className="flex flex-col gap-2">
        {options.map((opt) => (
          <label
            key={opt.value}
            className={clsx(
              'flex items-center gap-4 min-h-touch px-5 rounded-xl2 border-2 cursor-pointer transition-all duration-150 select-none',
              value === opt.value
                ? 'border-primary bg-blue-50 text-primary font-semibold'
                : 'border-border bg-white text-text hover:border-primary/50 hover:bg-blue-50/30'
            )}
          >
            <input
              type="radio"
              name={name}
              value={opt.value}
              checked={value === opt.value}
              onChange={() => onChange(opt.value)}
              className="sr-only"
            />
            {/* Custom radio indicator */}
            <span className={clsx(
              'w-7 h-7 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors',
              value === opt.value ? 'border-primary' : 'border-border'
            )}>
              {value === opt.value && (
                <span className="w-3.5 h-3.5 rounded-full bg-primary" />
              )}
            </span>
            {opt.icon && <span className="text-xl" aria-hidden="true">{opt.icon}</span>}
            <span className="text-body">{opt.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
