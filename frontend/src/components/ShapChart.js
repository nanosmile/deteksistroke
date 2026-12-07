'use client';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, LabelList } from 'recharts';

const COLOR_POS = '#DC3545'; // merah — meningkatkan risiko
const COLOR_NEG = '#28A745'; // hijau — menurunkan risiko

/**
 * Bar chart horizontal untuk SHAP values.
 * shapTop: [{ label, shap_value, direction }]
 */
export default function ShapChart({ shapTop }) {
  if (!shapTop || shapTop.length === 0) return null;

  const data = [...shapTop]
    .sort((a, b) => Math.abs(b.shap_value) - Math.abs(a.shap_value))
    .map((item) => ({
      name:  item.label,
      value: parseFloat(Math.abs(item.shap_value).toFixed(4)),
      raw:   item.shap_value,
      dir:   item.direction,
    }));

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const d = payload[0].payload;
      return (
        <div className="bg-white border-2 border-border rounded-xl p-3 shadow-lg text-small max-w-[200px]">
          <p className="font-semibold text-text">{d.name}</p>
          <p className={d.raw > 0 ? 'text-red-600' : 'text-green-600'}>
            {d.dir}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full">
      <h3 className="text-heading font-semibold mb-4 flex items-center gap-2">
        <span>📊</span> Faktor Risiko Utama
      </h3>
      <div className="flex gap-4 text-small mb-3">
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-4 h-4 rounded bg-risk-high" />
          Meningkatkan risiko
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-4 h-4 rounded bg-risk-low" />
          Menurunkan risiko
        </span>
      </div>
      <ResponsiveContainer width="100%" height={data.length * 64 + 20}>
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 4, right: 60, left: 8, bottom: 4 }}
        >
          <XAxis type="number" hide />
          <YAxis
            type="category"
            dataKey="name"
            width={130}
            tick={{ fontSize: 15, fill: '#1A1A1A', fontFamily: 'Inter, sans-serif' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={32}>
            {data.map((entry, index) => (
              <Cell key={index} fill={entry.raw > 0 ? COLOR_POS : COLOR_NEG} />
            ))}
            <LabelList
              dataKey="value"
              position="right"
              formatter={(v) => v.toFixed(3)}
              style={{ fontSize: 14, fill: '#6B7280', fontFamily: 'Inter' }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
