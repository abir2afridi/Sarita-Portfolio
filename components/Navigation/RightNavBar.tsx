import React from 'react';
import { Home, User, FileText, Briefcase, MessageSquare, Mail } from 'lucide-react';
import { NAV_LINKS } from '../../constants';

interface RightNavBarProps {
  activeSection: string;
  scrollToSection: (id: string) => void;
}

const IconMap: Record<string, React.ReactNode> = {
  Home: <Home size={18} />,
  User: <User size={18} />,
  FileText: <FileText size={18} />,
  Briefcase: <Briefcase size={18} />,
  MessageSquare: <MessageSquare size={18} />,
  Mail: <Mail size={18} />,
};

const RightNavBar: React.FC<RightNavBarProps> = ({ activeSection, scrollToSection }) => {
  return (
    <div className="fixed right-4 top-1/2 transform -translate-y-1/2 flex flex-col gap-4 z-50">
      {NAV_LINKS.map((link) => (
        <button
          key={link.id}
          onClick={() => scrollToSection(link.id)}
          className={`
            w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 shadow-md
            ${activeSection === link.id 
              ? 'bg-primary text-dark scale-110' 
              : 'bg-white text-gray-500 hover:bg-gray-100 hover:text-dark'}
          `}
          aria-label={link.label}
          title={link.label}
        >
          {IconMap[link.icon]}
        </button>
      ))}
    </div>
  );
};

export default RightNavBar;