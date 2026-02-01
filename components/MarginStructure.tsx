
import React from 'react';

export const MarginStructure: React.FC = () => {
  return (
    <section className="bg-black text-white px-6 py-24">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-12">Distributor & Dealer Margin Structure</h2>
        <div className="border-4 border-brand-yellow p-12 rounded-[4rem] relative overflow-hidden">
          <p className="text-brand-yellow text-lg font-bold uppercase tracking-widest mb-4">Earnings Potential</p>
          <h3 className="text-5xl md:text-8xl font-black mb-6">15% <span className="text-brand-yellow">to</span> 50%</h3>
          <p className="text-zinc-400 text-xl font-medium">
            Margins vary based on volume, category mix, and market performance.
          </p>
        </div>
      </div>
    </section>
  );
};
