import React, { useState } from 'react';
import SectionLayout from '../Layout/SectionLayout';
import { PORTFOLIO } from '../../constants';
import { Project } from '../../types';

interface PortfolioProps {
  scrollToSection: (id: string) => void;
}

const categories = ['All', 'Print Design', 'Web Design', 'Photography'];

const Portfolio: React.FC<PortfolioProps> = ({ scrollToSection }) => {
  const [filter, setFilter] = useState('All');

  const filteredProjects = filter === 'All' 
    ? PORTFOLIO 
    : PORTFOLIO.filter(p => p.category === filter);

  return (
    <SectionLayout id="portfolio" title="Portfolio" scrollToSection={scrollToSection}>
      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-4 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-1 text-xs font-bold uppercase tracking-wider rounded-full transition-colors ${
              filter === cat 
                ? 'bg-primary text-dark' 
                : 'bg-white text-gray-500 hover:bg-gray-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project: Project) => (
          <div key={project.id} className="group relative overflow-hidden rounded shadow-lg bg-white">
            <div className="aspect-[4/3] overflow-hidden">
                <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
            </div>
            {/* Overlay */}
            <div className="absolute inset-0 bg-dark/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-center p-4">
                <h4 className="text-white font-bold text-lg mb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{project.title}</h4>
                <span className="text-primary text-xs uppercase tracking-widest translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">{project.category}</span>
            </div>
          </div>
        ))}
      </div>
    </SectionLayout>
  );
};

export default Portfolio;