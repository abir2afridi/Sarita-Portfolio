import React from 'react';
import { NAV_LINKS } from '../../constants';

interface SidebarProps {
  activeSection: string;
  scrollToSection: (id: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeSection, scrollToSection }) => {
  return (
    <div className="hidden md:flex w-64 bg-primary flex-col justify-center items-center py-10 fixed left-0 top-0 h-full z-40 lg:w-72 shadow-lg">
        
      {/* Profile Circle in Sidebar */}
      <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white mb-8 shadow-sm">
          <img src="https://picsum.photos/200/200?random=99" alt="Profile" className="w-full h-full object-cover" />
      </div>

      <nav className="flex flex-col gap-6 w-full px-8">
        {NAV_LINKS.map((link) => (
          <button
            key={link.id}
            onClick={() => scrollToSection(link.id)}
            className={`text-dark font-bold text-left uppercase tracking-wider hover:opacity-70 transition-opacity text-sm flex items-center justify-between group ${activeSection === link.id ? 'opacity-100' : 'opacity-60'}`}
          >
            {link.label}
            {activeSection === link.id && <span className="w-2 h-2 bg-dark rounded-full"></span>}
          </button>
        ))}
      </nav>
      
      <div className="mt-auto px-8 w-full">
          <div className="text-xs font-bold text-dark opacity-60 text-center">© 2024 SARITA</div>
      </div>
    </div>
  );
};

export default Sidebar;