
import React from 'react';

export const InvestmentModel: React.FC = () => {
  return (
    <section className="bg-white px-6 py-24">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-12">Distribution Investment Model</h2>
        
        <div className="bg-brand-yellow p-10 md:p-16 rounded-[3rem] inline-block w-full max-w-2xl shadow-xl">
          <p className="text-sm font-bold uppercase tracking-widest text-black/60 mb-2">Required Capital</p>
          <h3 className="text-4xl md:text-6xl font-black text-black mb-8">₹10,00,000</h3>
          <p className="text-lg font-medium text-black/80 leading-relaxed max-w-lg mx-auto">
            The investment covers initial stock allocation, market activation, and operational setup 
            required to ensure structured brand growth within the assigned territory.
          </p>
        </div>
      </div>
    </section>
  );
};
