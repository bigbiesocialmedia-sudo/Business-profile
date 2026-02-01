
import React from 'react';

export const FieldManagerModel: React.FC = () => {
  return (
    <section className="bg-zinc-50 px-6 py-24 border-y border-zinc-100">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-black">Field Manager Model</h2>
        <div className="bg-white p-10 rounded-3xl shadow-sm border border-zinc-200">
          <p className="text-xl leading-relaxed text-gray-800 font-medium mb-6">
            Field Managers work exclusively for BIG BIE INNERWEARS.
          </p>
          <p className="text-lg leading-relaxed text-gray-600">
            Sales strategy, reporting, and execution are centrally controlled by the company, 
            while salary and local expenses are borne by the distributor. 
            This ensures accountability, performance tracking, and market discipline.
          </p>
        </div>
      </div>
    </section>
  );
};
