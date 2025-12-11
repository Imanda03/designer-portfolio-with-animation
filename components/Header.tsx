
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_LINKS, INITIAL_PROFILE } from '../constants';

interface HeaderProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const SunIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
);

const MoonIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
);

const DownloadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 9.707a1 1 0 011.414 0L9 11.293V3a1 1 0 112 0v8.293l1.293-1.586a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);

const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
    }
};

const Header: React.FC<HeaderProps> = ({ darkMode, toggleDarkMode }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const profile = INITIAL_PROFILE;

    useEffect(() => {
        const handleScrollEvent = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScrollEvent);
        return () => window.removeEventListener('scroll', handleScrollEvent);
    }, []);

    const navLinkVariants = {
        hidden: { y: -20, opacity: 0 },
        visible: { y: 0, opacity: 1 },
    };

    const getInitials = (name: string) => {
        if (!name) return 'KA';
        const parts = name.split(' ');
        if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
        return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    };

    return (
        <motion.header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${isScrolled ? 'bg-dark-bg/60 backdrop-blur-xl border-white/10 shadow-lg' : 'bg-transparent border-transparent'}`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="container mx-auto px-6 md:px-12 py-4 flex justify-between items-center">
                <a href="#home" onClick={(e) => handleScroll(e, '#home')} className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-brand-accent to-brand-secondary tracking-tight hover:opacity-80 transition-opacity">
                    {getInitials(profile.name)}
                </a>
                <nav className="hidden md:flex items-center space-x-10">
                    {NAV_LINKS.map((link) => (
                        <a key={link.name} href={link.href} onClick={(e) => handleScroll(e, link.href)} className="text-sm font-medium text-gray-400 hover:text-white transition-colors duration-300 relative group">
                            {link.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-accent transition-all duration-300 group-hover:w-full"></span>
                        </a>
                    ))}
                </nav>
                <div className="flex items-center space-x-6">
                     <motion.a
                        href={profile.cvLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hidden sm:flex items-center px-5 py-2 rounded-full font-semibold text-white bg-white/10 border border-white/10 hover:bg-white/20 hover:border-brand-accent/50 text-sm backdrop-blur-md transition-all duration-300"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <DownloadIcon />
                        Resume
                    </motion.a>

                    <button onClick={toggleDarkMode} className="p-2.5 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-brand-accent/50">
                        {darkMode ? <SunIcon /> : <MoonIcon />}
                    </button>
                    <div className="md:hidden">
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="z-50 relative text-gray-300 focus:outline-none">
                           <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path></svg>
                        </button>
                    </div>
                </div>
            </div>
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="md:hidden absolute top-0 left-0 w-full h-screen bg-dark-bg/95 backdrop-blur-2xl z-40"
                    >
                        <nav className="flex flex-col items-center justify-center h-full space-y-10">
                            {NAV_LINKS.map((link, index) => (
                                <motion.a
                                    key={link.name}
                                    href={link.href}
                                    onClick={(e) => {
                                        handleScroll(e, link.href);
                                        setIsMenuOpen(false);
                                    }}
                                    className="text-4xl font-bold text-gray-200 hover:text-brand-accent transition-colors"
                                    variants={navLinkVariants}
                                    initial="hidden"
                                    animate="visible"
                                    transition={{ delay: index * 0.1 }}
                                >
                                    {link.name}
                                </motion.a>
                            ))}
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
};

export default Header;
