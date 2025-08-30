import React from 'react';
import './MainContent.scss';
import CompanyCard from '../CompanyCard/CompanyCard';

const MainContent: React.FC = () => {
  return (
    <main className="main-content">
      <div className="main-content__container">
        <CompanyCard />
      </div>
    </main>
  );
};

export default MainContent;
