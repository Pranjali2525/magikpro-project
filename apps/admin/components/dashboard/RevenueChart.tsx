// components/dashboard/RevenueChart.tsx
"use client";

import { RevenueByBrand } from "@/types/dashboard.types";
import { useEffect, useRef } from "react";

interface RevenueChartProps {
  data: RevenueByBrand[];
}

export default function RevenueChart({ data }: RevenueChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current || !data.length) return;

    const ctx = canvasRef.current.getContext("2d");
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

    const colors = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444"];
    const total = data.reduce((sum, item) => sum + item.revenue, 0);
    let startAngle = 0;

    data.forEach((item, index) => {
      const sliceAngle = (item.revenue / total) * 2 * Math.PI;
      const endAngle = startAngle + sliceAngle;

      // Draw pie slice
      ctx.beginPath();
      ctx.moveTo(150, 150);
      ctx.arc(150, 150, 120, startAngle, endAngle);
      ctx.closePath();
      ctx.fillStyle = colors[index % colors.length];
      ctx.fill();

      // Draw label line and text
      const labelAngle = startAngle + sliceAngle / 2;
      const labelX = 150 + Math.cos(labelAngle) * 80;
      const labelY = 150 + Math.sin(labelAngle) * 80;

      ctx.beginPath();
      ctx.moveTo(150 + Math.cos(labelAngle) * 120, 150 + Math.sin(labelAngle) * 120);
      ctx.lineTo(labelX, labelY);
      ctx.strokeStyle = "#9CA3AF";
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.font = "12px Arial";
      ctx.fillStyle = "#1F2937";
      ctx.textAlign = "center";
      ctx.fillText(
        `${item.brandName} (${Math.round((item.revenue / total) * 100)}%)`,
        labelX,
        labelY - 10
      );

      startAngle = endAngle;
    });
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
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Revenue by Brand</h2>
      
      {data.length > 0 ? (
        <div className="flex flex-col items-center">
          <canvas
            ref={canvasRef}
            width={300}
            height={300}
            className="mb-4"
          />
          
          <div className="grid grid-cols-2 gap-4 w-full mt-4">
            {data.map((item, index) => (
              <div key={item._id} className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full bg-${index === 0 ? 'blue-500' : index === 1 ? 'green-500' : 'yellow-500'}`}></div>
                <span className="text-sm text-gray-600">{item.brandName}</span>
                <span className="text-sm font-semibold ml-auto">{formatCurrency(item.revenue)}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-8 text-gray-500">
          No revenue data available
        </div>
      )}
    </div>
  );
}