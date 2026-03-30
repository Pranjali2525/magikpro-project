'use client';

import { useState, useEffect, useRef } from 'react';
import { TrendingUp, Package, Calendar, BarChart3, LineChart, PieChart } from 'lucide-react';
import { Brand } from '../../types/brand';

interface ProductSalesGraphProps {
  brand: Brand;
  isMagikPro: boolean;
}

// ── Data ─────────────────────────────────────────────────────────────────────

const productData = {
  monthly: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    sales: [12500, 14800, 16200, 18900, 21500, 24200, 26800, 29100, 31500, 34200, 36800, 39500],
    growth: '+15.2%',
  },
  quarterly: {
    labels: ['Q1', 'Q2', 'Q3', 'Q4'],
    sales: [43500, 64600, 87400, 110500],
    growth: '+22.5%',
  },
  yearly: {
    labels: ['2021', '2022', '2023', '2024'],
    sales: [185000, 268000, 389000, 512000],
    growth: '+31.6%',
  },
};

const PIE_COLORS = [
  '#3B82F6', '#60A5FA', '#93C5FD', '#BFDBFE',
  '#F59E0B', '#FBBF24', '#10B981', '#34D399',
  '#8B5CF6', '#A78BFA', '#EC4899', '#F9A8D4',
];

// ── Helpers ──────────────────────────────────────────────────────────────────

function formatCurrency(value: number): string {
  if (value >= 100000) return `₹${(value / 100000).toFixed(1)}L`;
  if (value >= 1000) return `₹${(value / 1000).toFixed(0)}K`;
  return `₹${value}`;
}

// ── Main component ────────────────────────────────────────────────────────────

export default function ProductSalesGraph({ brand, isMagikPro }: ProductSalesGraphProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [animateBars, setAnimateBars] = useState(false);
  const [chartType, setChartType] = useState<'bar' | 'line' | 'pie'>('bar');
  const [selectedPeriod, setSelectedPeriod] = useState<'monthly' | 'quarterly' | 'yearly'>('monthly');

  // Use brand color from API, fall back to hardcoded defaults
  const brandColor = brand.primaryColor ?? (isMagikPro ? '#2563EB' : '#059669');

  // Scroll-into-view observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          setAnimateBars(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Re-trigger bar animation when period changes
  useEffect(() => {
    if (!isVisible) return;
    setAnimateBars(false);
    const t = setTimeout(() => setAnimateBars(true), 50);
    return () => clearTimeout(t);
  }, [selectedPeriod, isVisible]);

  const currentData = productData[selectedPeriod];
  const maxSales = Math.max(...currentData.sales);
  const totalSales = currentData.sales.reduce((sum, v) => sum + v, 0);
  const averageSales = Math.round(totalSales / currentData.sales.length);

  // ── Bar chart ──────────────────────────────────────────────────────────────

  const renderBarChart = () => (
    <div className="w-full overflow-x-auto">
      <div className="min-w-[520px]">
        {/* Y-axis labels + bars */}
        <div className="flex gap-3">
          {/* Y-axis */}
          <div className="flex flex-col justify-between text-[10px] text-gray-400 text-right pb-10 w-10 shrink-0">
            {[100, 75, 50, 25, 0].map((p) => (
              <span key={p}>{formatCurrency((maxSales * p) / 100)}</span>
            ))}
          </div>

          {/* Bars */}
          <div className="flex-1">
            {/* Grid + bars */}
            <div className="relative h-56">
              {/* Horizontal grid lines */}
              {[0, 25, 50, 75, 100].map((p) => (
                <div
                  key={p}
                  className="absolute w-full border-t border-gray-100"
                  style={{ bottom: `${p}%` }}
                />
              ))}

              {/* Bar columns */}
              <div className="absolute inset-0 flex items-end justify-between gap-1.5 px-1">
                {currentData.sales.map((sale, idx) => {
                  const heightPct = (sale / maxSales) * 100;
                  return (
                    <div
                      key={idx}
                      className="flex-1 relative group"
                      style={{ height: '100%', display: 'flex', alignItems: 'flex-end' }}
                    >
                      {/* Tooltip */}
                      <div
                        className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10"
                      >
                        {formatCurrency(sale)}
                      </div>
                      {/* Bar */}
                      <div
                        className="w-full rounded-t-md transition-all duration-700 ease-out"
                        style={{
                          height: animateBars ? `${heightPct}%` : '0%',
                          backgroundColor: brandColor,
                          minHeight: '3px',
                          transitionDelay: `${idx * 40}ms`,
                        }}
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* X-axis labels */}
            <div className="flex justify-between gap-1.5 px-1 mt-2">
              {currentData.labels.map((label, idx) => (
                <div key={idx} className="flex-1 text-center text-[10px] font-medium text-gray-500">
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // ── Line chart ─────────────────────────────────────────────────────────────
  // FIX: use viewBox="0 0 100 100" so polyline coords and circle cx/cy all live
  // in the same coordinate space. Without viewBox, cx="30%" resolves to 30% of
  // the SVG element width — which is NOT the same as the polyline's x=30 in
  // user-space, causing dots to be misaligned.

  const renderLineChart = () => {
    const count = currentData.sales.length;
    const points = currentData.sales.map((sale, idx) => ({
      x: count === 1 ? 50 : (idx / (count - 1)) * 96 + 2, // 2..98 range, small padding
      y: 2 + (1 - sale / maxSales) * 86,                   // 2..88 range, top + bottom padding
    }));

    const polylineStr = points.map((p) => `${p.x},${p.y}`).join(' ');

    // Build fill area path
    const areaPath = [
      `M ${points[0].x} 90`,
      ...points.map((p) => `L ${p.x} ${p.y}`),
      `L ${points[points.length - 1].x} 90`,
      'Z',
    ].join(' ');

    return (
      <div className="w-full">
        <div className="flex gap-3">
          {/* Y-axis labels */}
          <div className="flex flex-col justify-between text-[10px] text-gray-400 text-right w-10 shrink-0 pb-8">
            {[maxSales, maxSales * 0.75, maxSales * 0.5, maxSales * 0.25, 0].map((v, i) => (
              <span key={i}>{formatCurrency(v)}</span>
            ))}
          </div>

          <div className="flex-1">
            {/* SVG chart */}
            <div className="relative h-56">
              <svg
                viewBox="0 0 100 92"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full"
              >
                {/* Horizontal grid lines at 0/25/50/75/100% of data range */}
                {[0, 25, 50, 75, 100].map((pct) => {
                  const cy = 2 + (1 - pct / 100) * 86;
                  return (
                    <line
                      key={pct}
                      x1="0" y1={cy} x2="100" y2={cy}
                      stroke="#E5E7EB" strokeWidth="0.5"
                    />
                  );
                })}

                {/* Area fill */}
                <path
                  d={areaPath}
                  fill={brandColor}
                  fillOpacity="0.08"
                />

                {/* Line */}
                <polyline
                  points={polylineStr}
                  fill="none"
                  stroke={brandColor}
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Dots — cx/cy are numeric in the same 0-100 coordinate space */}
                {points.map((pt, idx) => (
                  <g key={idx}>
                    {/* Outer glow ring */}
                    <circle cx={pt.x} cy={pt.y} r="2.5" fill={brandColor} fillOpacity="0.2" />
                    {/* Inner dot */}
                    <circle cx={pt.x} cy={pt.y} r="1.5" fill={brandColor} stroke="white" strokeWidth="0.8" />
                  </g>
                ))}
              </svg>
            </div>

            {/* X-axis labels */}
            <div className="flex justify-between mt-2">
              {currentData.labels.map((label, idx) => (
                <div
                  key={idx}
                  className="text-center text-[10px] font-medium text-gray-500"
                  style={{ width: `${100 / count}%` }}
                >
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ── Pie chart ──────────────────────────────────────────────────────────────

  const renderPieChart = () => {
    const total = currentData.sales.reduce((sum, v) => sum + v, 0);
    let angle = -90; // start from top

    const slices = currentData.sales.map((sale, idx) => {
      const sweep = (sale / total) * 360;
      const startRad = (angle * Math.PI) / 180;
      const endRad = ((angle + sweep) * Math.PI) / 180;
      const x1 = 50 + 42 * Math.cos(startRad);
      const y1 = 50 + 42 * Math.sin(startRad);
      const x2 = 50 + 42 * Math.cos(endRad);
      const y2 = 50 + 42 * Math.sin(endRad);
      const largeArc = sweep > 180 ? 1 : 0;
      const path = `M 50 50 L ${x1.toFixed(3)} ${y1.toFixed(3)} A 42 42 0 ${largeArc} 1 ${x2.toFixed(3)} ${y2.toFixed(3)} Z`;
      angle += sweep;

      return {
        path,
        color: PIE_COLORS[idx % PIE_COLORS.length],
        label: currentData.labels[idx],
        value: sale,
        percentage: ((sale / total) * 100).toFixed(1),
      };
    });

    return (
      <div className="flex flex-col md:flex-row items-center justify-center gap-8 py-4">
        {/* Donut */}
        <div className="relative w-52 h-52 shrink-0">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            {slices.map((slice, idx) => (
              <path
                key={idx}
                d={slice.path}
                fill={slice.color}
                stroke="white"
                strokeWidth="0.8"
              />
            ))}
            {/* Centre hole */}
            <circle cx="50" cy="50" r="22" fill="white" />
            {/* Centre label */}
            <text
              x="50" y="47"
              textAnchor="middle"
              fontSize="5"
              fontWeight="600"
              fill="#111827"
            >
              {formatCurrency(total)}
            </text>
            <text
              x="50" y="54"
              textAnchor="middle"
              fontSize="3.5"
              fill="#6B7280"
            >
              Total
            </text>
          </svg>
        </div>

        {/* Legend */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-2.5">
          {slices.map((slice, idx) => (
            <div key={idx} className="flex items-center gap-2 text-xs min-w-0">
              <div
                className="w-2.5 h-2.5 rounded-sm shrink-0"
                style={{ backgroundColor: slice.color }}
              />
              <span className="text-gray-500 shrink-0 w-7">{slice.label}</span>
              <span className="font-semibold truncate" style={{ color: brandColor }}>
                {formatCurrency(slice.value)}
              </span>
              <span className="text-gray-400 shrink-0">({slice.percentage}%)</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // ── Render ─────────────────────────────────────────────────────────────────

  const btnActive = { backgroundColor: brandColor, color: '#fff' };
  const btnInactive = { color: '#4B5563' };

  return (
    <section className="py-16 bg-gray-50" ref={sectionRef}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4"
            style={{ backgroundColor: `${brandColor}15` }}
          >
            <TrendingUp size={14} style={{ color: brandColor }} />
            <span className="text-xs font-medium" style={{ color: brandColor }}>
              Our Growth Story
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Product Sales{' '}
            <span style={{ color: brandColor }}>Performance</span>
          </h2>
          <div
            className="w-20 h-0.5 rounded-full mx-auto"
            style={{ background: `linear-gradient(90deg, ${brandColor}, ${brand.secondaryColor ?? brandColor})` }}
          />
          <p className="text-sm text-gray-500 max-w-2xl mx-auto mt-3">
            Witness our incredible journey of growth and customer trust
          </p>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {[
            { icon: Package, label: 'Total Sales', value: formatCurrency(totalSales) },
            { icon: Calendar, label: 'Average per Period', value: formatCurrency(averageSales) },
            { icon: TrendingUp, label: 'Growth Rate', value: currentData.growth, green: true },
          ].map(({ icon: Icon, label, value, green }) => (
            <div
              key={label}
              className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100"
            >
              <Icon
                size={24}
                className="mx-auto mb-2"
                style={{ color: green ? '#16A34A' : brandColor }}
              />
              <div
                className="text-xl font-bold"
                style={{ color: green ? '#16A34A' : '#111827' }}
              >
                {value}
              </div>
              <div className="text-xs text-gray-500 mt-0.5">{label}</div>
            </div>
          ))}
        </div>

        {/* Controls */}
        <div className="flex flex-wrap justify-center gap-3 mb-6">
          {/* Chart type toggle */}
          <div className="flex gap-1 bg-gray-100 p-1 rounded-lg">
            {(
              [
                { type: 'bar' as const, Icon: BarChart3, label: 'Bar' },
                { type: 'line' as const, Icon: LineChart, label: 'Line' },
                { type: 'pie' as const, Icon: PieChart, label: 'Pie' },
              ] as const
            ).map(({ type, Icon, label }) => (
              <button
                key={type}
                onClick={() => setChartType(type)}
                className="px-3 py-1.5 rounded-md text-xs font-medium transition-all flex items-center gap-1"
                style={chartType === type ? btnActive : btnInactive}
              >
                <Icon size={13} />
                {label}
              </button>
            ))}
          </div>

          {/* Period toggle */}
          <div className="flex gap-1 bg-gray-100 p-1 rounded-lg">
            {(['monthly', 'quarterly', 'yearly'] as const).map((p) => (
              <button
                key={p}
                onClick={() => setSelectedPeriod(p)}
                className="px-3 py-1.5 rounded-md text-xs font-medium transition-all capitalize"
                style={selectedPeriod === p ? btnActive : btnInactive}
              >
                {p.charAt(0).toUpperCase() + p.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Chart container */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 min-h-[320px] flex items-center">
          <div className="w-full">
            {chartType === 'bar' && renderBarChart()}
            {chartType === 'line' && renderLineChart()}
            {chartType === 'pie' && renderPieChart()}
          </div>
        </div>

        {/* Insight footer */}
        <div className="mt-6 text-center">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full"
            style={{ backgroundColor: `${brandColor}10` }}
          >
            <TrendingUp size={12} style={{ color: brandColor }} />
            <p className="text-xs text-gray-500">
              {isMagikPro
                ? 'Consistent growth reflecting our commitment to quality innovation.'
                : 'Growing love for natural, preservative-free products.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
