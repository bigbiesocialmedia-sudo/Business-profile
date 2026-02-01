
import React from 'react';

export const ClosingStatement: React.FC = () => {
  return (
    <section className="bg-brand-yellow px-6 py-24 md:py-32 flex flex-col items-center text-center">
      <div className="max-w-4xl">
        <h2 className="text-3xl md:text-5xl font-black text-black mb-6 leading-tight uppercase">
          BIG BIE INNERWEARS – Building Profitable Dealer Partnerships Across India
        </h2>
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 mt-10">
          <span className="px-6 py-2 bg-black text-brand-yellow rounded-full font-bold text-sm tracking-wide">STRUCTURED GROWTH</span>
          <span className="px-6 py-2 bg-black text-brand-yellow rounded-full font-bold text-sm tracking-wide">CONTROLLED BRANDING</span>
          <span className="px-6 py-2 bg-black text-brand-yellow rounded-full font-bold text-sm tracking-wide">SUSTAINABLE PROFITS</span>
        </div>
      </div>
    </section>
  );
};
