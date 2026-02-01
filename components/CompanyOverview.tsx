
import React from 'react';

export const CompanyOverview: React.FC = () => {
  return (
    <section className="bg-white px-6 py-24">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-black border-l-8 border-brand-yellow pl-6">
          Company Overview
        </h2>
        <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
          <p>
            BIG BIE INNERWEARS operates as a professionally managed innerwear brand with centralized decision-making 
            across pricing, branding, sales strategy, and market execution.
          </p>
          <p>
            The company follows a distributor-led expansion model designed to scale region by region while maintaining 
            brand consistency, discipline, and long-term sustainability.
          </p>
        </div>
      </div>
    </section>
  );
};
