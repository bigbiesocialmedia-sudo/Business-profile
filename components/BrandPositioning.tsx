
import React from 'react';

interface InfoCardProps {
  title: string;
  description: string;
}

const InfoCard: React.FC<InfoCardProps> = ({ title, description }) => (
  <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col h-full">
    <h3 className="text-xl font-bold mb-4 text-black">{title}</h3>
    <p className="text-gray-600 leading-relaxed">{description}</p>
  </div>
);

export const BrandPositioning: React.FC = () => {
  return (
    <section className="bg-gray-50 px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <InfoCard 
            title="Proven Market Demand" 
            description="India’s women’s innerwear market is growing rapidly, driven by daily-use essentials with repeat purchase behavior." 
          />
          <InfoCard 
            title="Dealer-Focused Profitability" 
            description="Strong wholesale margins, controlled pricing, and structured sales systems ensure predictable ROI." 
          />
          <InfoCard 
            title="Consistent Supply Chain" 
            description="Centralized manufacturing and inventory planning ensure uninterrupted stock flow and timely dispatch." 
          />
        </div>
      </div>
    </section>
  );
};
