'use client';

import { ReactNode } from 'react';

interface LegalSectionProps {
  title: string;
  children: ReactNode;
  index?: number;
}

export default function LegalSection({ title, children, index }: LegalSectionProps) {
  return (
    <section className="mb-8 last:mb-0">
      <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
        {index !== undefined && (
          <span className="w-7 h-7 bg-gray-100 rounded-full flex items-center justify-center text-sm font-medium text-gray-600 mr-3">
            {index}
          </span>
        )}
        {title}
      </h2>
      <div className="pl-0 md:pl-10">
        {children}
      </div>
    </section>
  );
}