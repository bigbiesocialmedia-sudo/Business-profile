
import React from 'react';

export const SalesMarketingControl: React.FC = () => {
  const points = [
    "MRP, pricing, and dealer schemes defined by BIG BIE",
    "Uniform brand communication across all markets",
    "Consistent retail experience nationwide"
  ];

  return (
    <section className="bg-white px-6 py-24">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-10 text-center">Centralized Sales & Marketing Control</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {points.map((point, i) => (
            <div key={i} className="p-8 bg-gray-50 rounded-2xl border border-gray-100 text-center flex flex-col items-center">
              <div className="w-12 h-1 bg-brand-yellow mb-6"></div>
              <p className="text-lg font-semibold text-gray-900">{point}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
