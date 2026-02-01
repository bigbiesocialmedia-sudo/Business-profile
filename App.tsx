
import React from 'react';
import { Hero } from './components/Hero';
import { BrandPositioning } from './components/BrandPositioning';
import { CompanyOverview } from './components/CompanyOverview';
import { ProductPortfolio } from './components/ProductPortfolio';
import { InvestmentModel } from './components/InvestmentModel';
import { Responsibilities } from './components/Responsibilities';
import { FieldManagerModel } from './components/FieldManagerModel';
import { SalesMarketingControl } from './components/SalesMarketingControl';
import { MarginStructure } from './components/MarginStructure';
import { TermsConditions } from './components/TermsConditions';
import { ClosingStatement } from './components/ClosingStatement';

const App: React.FC = () => {
  return (
    <main className="min-h-screen">
      <Hero />
      <BrandPositioning />
      <CompanyOverview />
      <ProductPortfolio />
      <InvestmentModel />
      <Responsibilities />
      <FieldManagerModel />
      <SalesMarketingControl />
      <MarginStructure />
      <TermsConditions />
      <ClosingStatement />
    </main>
  );
};

export default App;
