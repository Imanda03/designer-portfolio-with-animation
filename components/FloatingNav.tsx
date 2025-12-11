import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface FloatingNavProps {
    navLinks: { name: string; href: string }[];
}

const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
    }
};

const FloatingNav: React.FC<FloatingNavProps> = ({ navLinks }) => {
    const [activeSection, setActiveSection] = useState<string>('');

    useEffect(() => {
        const handleScrollEvent = () => {
            // Fix: Specify HTMLElement generic for querySelector to access offsetTop property.
            const sections = navLinks.map(link => document.querySelector<HTMLElement>(link.href));
            const scrollPosition = window.scrollY + window.innerHeight / 2;

            for (const section of sections) {
                if (section && section.offsetTop <= scrollPosition && section.offsetTop + section.clientHeight > scrollPosition) {
                    setActiveSection(section.id);
                    break;
                }
            }
        };

        window.addEventListener('scroll', handleScrollEvent, { passive: true });
        handleScrollEvent(); // Set initial active section

        return () => window.removeEventListener('scroll', handleScrollEvent);
    }, [navLinks]);

    return (
        <nav className="hidden md:flex fixed right-5 top-1/2 -translate-y-1/2 z-40">
            <ul className="flex flex-col items-center justify-center gap-4">
                {navLinks.map(link => (
                    <li key={link.href}>
                        <a 
                            href={link.href}
                            onClick={(e) => handleScroll(e, link.href)}
                            className="relative w-3 h-3 rounded-full bg-gray-600 hover:bg-brand-secondary transition-colors duration-300 flex items-center justify-center group"
                            aria-label={`Go to ${link.name} section`}
                        >
                            {activeSection === link.href.substring(1) && (
                                <motion.span 
                                    layoutId="active-dot"
                                    className="absolute w-3 h-3 rounded-full bg-brand-secondary shadow-glow-sm"
                                    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                                />
                            )}
                            <span className="absolute right-full mr-4 px-3 py-1 bg-gray-800 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                {link.name}
                            </span>
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
};

export default FloatingNav;