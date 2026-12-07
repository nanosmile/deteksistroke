'use client';
import { useState } from 'react';
import { clsx } from 'clsx';

/**
 * Input field besar dengan validasi real-time.
 * Menampilkan pesan error segera setelah blur (pindah field).
 */
export default function InputField({
  label,
  id,
  type = 'text',
  value,
  onChange,
  placeholder = '',
  hint = '',           // Teks bantuan di bawah label
  validate,            // fn(value) → string | null
  required = false,
  unit = '',           // Satuan (misal "mmHg", "kg")
  min,
  max,
  step,
  disabled = false,
  icon = null,
  derived = null,      // Info turunan (misal "IMT: 24.5 — Normal")
}) {
  const [touched, setTouched] = useState(false);

  const errorMsg = touched && validate ? validate(value) : null;
  const hasError = Boolean(errorMsg);

  return (
    <div className="flex flex-col gap-1 w-full">
      {/* Label */}
      <label
        htmlFor={id}
        className="font-semibold text-body text-text flex items-center gap-2"
      >
        {icon && <span className="text-xl">{icon}</span>}
        {label}
        {required && <span className="text-error-text" aria-hidden="true">*</span>}
      </label>

      {/* Hint */}
      {hint && (
        <p className="text-small text-muted -mt-0.5">{hint}</p>
      )}

      {/* Input + unit */}
      <div className="relative flex items-center">
        <input
          id={id}
          name={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={() => setTouched(true)}
          placeholder={placeholder}
          required={required}
          min={min}
          max={max}
          step={step}
          disabled={disabled}
          aria-describedby={hasError ? `${id}-error` : hint ? `${id}-hint` : undefined}
          aria-invalid={hasError}
          className={clsx(
            'input-field pr-16',
            hasError && 'error',
          )}
        />
        {unit && (
          <span className="absolute right-4 text-muted text-small font-medium pointer-events-none">
            {unit}
          </span>
        )}
      </div>

      {/* Nilai turunan real-time (misal IMT / tekanan darah) */}
      {derived && (
        <p className={clsx(
          'text-small font-medium px-3 py-1.5 rounded-lg',
          derived.type === 'normal' && 'bg-green-50 text-green-700',
          derived.type === 'warning' && 'bg-yellow-50 text-yellow-800',
          derived.type === 'danger'  && 'bg-red-50 text-red-700',
          !derived.type && 'bg-surface text-muted',
        )}>
          {derived.icon && <span className="mr-1">{derived.icon}</span>}
          {derived.text}
        </p>
      )}

      {/* Pesan error */}
      {hasError && (
        <p id={`${id}-error`} role="alert" className="error-msg">
          ⚠️ {errorMsg}
        </p>
      )}
    </div>
  );
}
