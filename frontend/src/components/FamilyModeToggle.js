'use client';
import { clsx } from 'clsx';

/**
 * Toggle Mode Keluarga — anggota keluarga mengisi data untuk lansia.
 */
export default function FamilyModeToggle({ enabled, onChange }) {
  return (
    <div className={clsx(
      'flex items-center justify-between gap-4 rounded-xl2 border-2 p-5 transition-colors',
      enabled ? 'border-primary bg-blue-50' : 'border-border bg-surface'
    )}>
      <div className="flex items-center gap-3">
        <span className="text-2xl" aria-hidden="true">👨‍👩‍👧</span>
        <div>
          <p className="font-semibold text-body">Mode Keluarga</p>
          <p className="text-small text-muted">Isi data untuk anggota keluarga lansia</p>
        </div>
      </div>

      {/* Toggle switch */}
      <button
        type="button"
        role="switch"
        aria-checked={enabled}
        onClick={() => onChange(!enabled)}
        className={clsx(
          'relative inline-flex h-8 w-16 flex-shrink-0 cursor-pointer rounded-full border-2 transition-colors duration-300',
          'focus:outline-none focus:ring-4 focus:ring-primary/30',
          enabled ? 'bg-primary border-primary' : 'bg-border border-border'
        )}
      >
        <span
          className={clsx(
            'inline-block h-6 w-6 mt-0.5 rounded-full bg-white shadow transition-transform duration-300',
            enabled ? 'translate-x-8' : 'translate-x-0.5'
          )}
        />
        <span className="sr-only">{enabled ? 'Nonaktifkan' : 'Aktifkan'} Mode Keluarga</span>
      </button>
    </div>
  );
}
