
import React from 'react';
import { INITIAL_PROFILE } from '../constants';

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();
    const name = INITIAL_PROFILE.name;

    const handleScrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      document.querySelector('#home')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <footer className="w-full py-6 border-t border-white/10 mt-24">
            <div className="container mx-auto px-8 text-center text-gray-500 text-sm">
                <p>&copy; {currentYear} {name}. All Rights Reserved.</p>
                <a 
                    href="#home" 
                    onClick={handleScrollToTop} 
                    className="mt-2 inline-block hover:text-brand-secondary transition-colors"
                >
                    Back to Top
                </a>
            </div>
        </footer>
    );
};

export default Footer;
