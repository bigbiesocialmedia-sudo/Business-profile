
import React from 'react';

interface ListSectionProps {
  title: string;
  items: string[];
  theme: 'yellow' | 'white';
}

const ListSection: React.FC<ListSectionProps> = ({ title, items, theme }) => (
  <div className={`p-10 rounded-3xl ${theme === 'yellow' ? 'bg-brand-yellow' : 'bg-gray-50 border border-gray-100'}`}>
    <h3 className="text-2xl font-bold mb-8 text-black">{title}</h3>
    <ul className="space-y-4">
      {items.map((item, idx) => (
        <li key={idx} className="flex items-start">
          <span className="mr-3 text-xl leading-none">•</span>
          <span className="text-lg font-medium text-gray-800">{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

export const Responsibilities: React.FC = () => {
  const companyDuties = [
    "Complete sales & marketing strategy",
    "Branding, creatives, and promotional schemes",
    "Dedicated Relationship Manager support",
    "Retail coordination & market expansion planning",
    "Bill collection systems",
    "Appointment and control of Field Managers"
  ];

  const distributorDuties = [
    "Warehouse / godown setup",
    "Rent, electricity, and operational maintenance",
    "Field Manager salary and expenses",
    "Delivery vehicle arrangement",
    "Local distribution and retail collections"
  ];

  return (
    <section className="bg-white px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <ListSection title="What BIG BIE Controls" items={companyDuties} theme="yellow" />
          <ListSection title="Distributor Responsibilities" items={distributorDuties} theme="white" />
        </div>
      </div>
    </section>
  );
};
