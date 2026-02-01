
import React from 'react';

interface ProductCardProps {
  category: string;
  items: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ category, items }) => (
  <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl hover:border-brand-yellow transition-colors duration-300">
    <h4 className="text-xl font-bold text-white mb-2">{category}</h4>
    <p className="text-zinc-400">{items}</p>
  </div>
);

export const ProductPortfolio: React.FC = () => {
  return (
    <section className="bg-black text-white px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Product Portfolio</h2>
          <p className="text-xl text-brand-yellow font-medium">High-rotation SKUs designed for mass-market acceptance.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <ProductCard category="Bras" items="Everyday, Sports, Comfort, Premium" />
          <ProductCard category="Panties" items="Cotton, Stretch, Seamless" />
          <ProductCard category="Slips" items="Inner Essentials" />
          <ProductCard category="Essentials" items="Core women's innerwear with repeat demand" />
        </div>
      </div>
    </section>
  );
};
