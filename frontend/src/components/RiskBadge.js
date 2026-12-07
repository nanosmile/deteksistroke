'use client';
import { clsx } from 'clsx';

const CONFIG = {
  rendah:  { emoji: '😊', label: 'RISIKO RENDAH',  cls: 'risk-badge-rendah',  bg: 'bg-green-50',  bar: 'bg-risk-low' },
  sedang:  { emoji: '😐', label: 'RISIKO SEDANG',  cls: 'risk-badge-sedang',  bg: 'bg-yellow-50', bar: 'bg-risk-medium' },
  tinggi:  { emoji: '😟', label: 'RISIKO TINGGI',  cls: 'risk-badge-tinggi',  bg: 'bg-red-50',    bar: 'bg-risk-high' },
};

/**
 * Badge besar untuk tampilan hasil prediksi.
 * riskLevel: 'rendah' | 'sedang' | 'tinggi'
 * probability: 0–100 (persen)
 */
export default function RiskBadge({ riskLevel, probability }) {
  const cfg = CONFIG[riskLevel] || CONFIG.rendah;

  return (
    <div className={clsx(
      'flex flex-col items-center gap-3 rounded-xl2 p-8 border-2 w-full',
      cfg.cls, cfg.bg
    )}>
      {/* Ikon wajah */}
      <span className="text-7xl" role="img" aria-label={cfg.label}>{cfg.emoji}</span>

      {/* Label risiko */}
      <h2 className="text-title font-bold tracking-wide text-center">{cfg.label}</h2>

      {/* Persentase besar */}
      <p className="text-display font-extrabold">{probability}%</p>
      <p className="text-small text-center opacity-80">kemungkinan risiko stroke</p>

      {/* Progress bar visual */}
      <div className="w-full bg-white/60 rounded-full h-4 overflow-hidden border border-white/40">
        <div
          className={clsx('h-4 rounded-full transition-all duration-700', cfg.bar)}
          style={{ width: `${Math.min(probability, 100)}%` }}
          role="progressbar"
          aria-valuenow={probability}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
    </div>
  );
}
