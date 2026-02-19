// components/dashboard/TrendsChart.tsx
"use client";

import { TrendData } from "@/types/dashboard.types";
import { useEffect, useRef } from "react";

interface TrendsChartProps {
  data: TrendData[];
}

export default function TrendsChart({ data }: TrendsChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current || !data.length) return;

    const ctx = canvasRef.current.getContext("2d");
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

    const maxOrders = Math.max(...data.map(d => d.orders), 1);
    const maxRevenue = Math.max(...data.map(d => d.revenue), 1);
    const width = 600;
    const height = 200;
    const padding = 40;

    // Draw axes
    ctx.beginPath();
    ctx.strokeStyle = "#E5E7EB";
    ctx.lineWidth = 1;
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();

    // Draw orders line (blue)
    ctx.beginPath();
    ctx.strokeStyle = "#3B82F6";
    ctx.lineWidth = 2;
    data.forEach((point, i) => {
      const x = padding + (i * (width - 2 * padding) / (data.length - 1));
      const y = height - padding - (point.orders / maxOrders) * (height - 2 * padding);
      
      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });
    ctx.stroke();

    // Draw revenue line (green)
    ctx.beginPath();
    ctx.strokeStyle = "#10B981";
    ctx.lineWidth = 2;
    data.forEach((point, i) => {
      const x = padding + (i * (width - 2 * padding) / (data.length - 1));
      const y = height - padding - (point.revenue / maxRevenue) * (height - 2 * padding);
      
      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });
    ctx.stroke();

    // Draw x-axis labels
    ctx.font = "10px Arial";
    ctx.fillStyle = "#6B7280";
    data.forEach((point, i) => {
      const x = padding + (i * (width - 2 * padding) / (data.length - 1)) - 20;
      ctx.fillText(point.displayDate.split(',')[0], x, height - padding + 15);
    });

    // Draw legend
    ctx.fillStyle = "#3B82F6";
    ctx.fillRect(width - 150, 20, 12, 12);
    ctx.font = "12px Arial";
    ctx.fillStyle = "#1F2937";
    ctx.fillText("Orders", width - 130, 32);

    ctx.fillStyle = "#10B981";
    ctx.fillRect(width - 150, 45, 12, 12);
    ctx.fillStyle = "#1F2937";
    ctx.fillText("Revenue", width - 130, 57);

  }, [data]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">7-Day Trends</h2>
      
      {data.some(d => d.orders > 0 || d.revenue > 0) ? (
        <div className="overflow-x-auto">
          <canvas
            ref={canvasRef}
            width={600}
            height={250}
            className="w-full h-auto"
          />
          
          <div className="grid grid-cols-7 gap-2 mt-4">
            {data.map((day) => (
              <div key={day.date} className="text-center">
                <p className="text-xs text-gray-500">{day.displayDate.split(',')[0]}</p>
                <p className="text-sm font-semibold text-blue-600">{day.orders}</p>
                <p className="text-xs text-green-600">{formatCurrency(day.revenue)}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-8 text-gray-500">
          No trend data available for the last 7 days
        </div>
      )}
    </div>
  );
}