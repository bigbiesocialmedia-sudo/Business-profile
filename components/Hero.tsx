
import React from 'react';
import logo from '../asset/logo.jpeg';

export const Hero: React.FC = () => {
  return (
    <section className="bg-brand-yellow px-6 py-20 md:py-32 flex flex-col items-center text-center">
      <div className="max-w-4xl flex flex-col items-center">
        <div className="mb-10">
          <img
            src={logo}
            alt="BIG BIE INNERWEARS Logo"
            className="h-24 md:h-32 object-contain"
          />
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-black mb-6">
          Why Partner with BIG BIE INNERWEARS?
        </h1>
        <p className="text-xl md:text-2xl font-semibold text-gray-800 mb-10 leading-snug">
          A distributor-led innerwear brand built for volume, consistency, and long-term profitability.
        </p>
        <div className="h-1 w-24 bg-black mb-10 mx-auto"></div>
        <p className="text-lg md:text-xl text-gray-900 leading-relaxed max-w-3xl mx-auto">
          BIG BIE Innerwears is an affordable–premium women’s innerwear brand focused on high-rotation essentials.
          Built on a distributor-first growth model, BIG BIE ensures centralized control, consistent branding,
          and scalable expansion across India.
        </p>
      </div>
    </section>
  );
};
