
import React from 'react';

export const TermsConditions: React.FC = () => {
  const terms = [
    "Minimum investment of ₹10,00,000 mandatory",
    "Security deposit refundable as per agreement",
    "Stock maintenance compulsory",
    "Territory exclusivity based on performance",
    "No competing brands allowed",
    "Payment cycle discipline mandatory",
    "Brand SOP compliance required",
    "Agreement review and renewal clause applicable"
  ];

  return (
    <section className="bg-white px-6 py-24">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 text-center text-black">Distributor & Dealer Terms</h2>
        <div className="bg-zinc-50 rounded-3xl p-10 border border-zinc-100">
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
            {terms.map((term, i) => (
              <li key={i} className="flex items-start text-gray-700 font-medium">
                <span className="text-brand-yellow font-bold mr-2 text-xl">•</span>
                <span>{term}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
