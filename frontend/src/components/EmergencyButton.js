'use client';

/**
 * Tombol darurat 119 — hanya tampil jika risiko TINGGI.
 */
export default function EmergencyButton() {
  return (
    <a
      href="tel:119"
      className="flex items-center justify-center gap-3
                 bg-red-600 text-white font-bold text-body
                 rounded-xl2 min-h-touch px-8 w-full
                 shadow-lg shadow-red-200
                 transition-all duration-200
                 hover:bg-red-700 active:scale-95
                 focus:outline-none focus:ring-4 focus:ring-red-300"
      role="button"
      aria-label="Hubungi layanan darurat 119"
    >
      <span className="text-2xl" aria-hidden="true">🚨</span>
      <span>Hubungi 119 (Darurat)</span>
    </a>
  );
}
