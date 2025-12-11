
import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Blog from './components/Blog';
import Contact from './components/Contact';
import ThreeBackground from './components/ThreeBackground';
import CursorFollower from './components/CursorFollower';
import FloatingNav from './components/FloatingNav';
import Footer from './components/Footer';
import { NAV_LINKS } from './constants';

const Portfolio: React.FC = () => {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    const isDarkMode = localStorage.getItem('darkMode') !== 'false';
    setDarkMode(isDarkMode);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('darkMode', String(darkMode));
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(prevMode => !prevMode);
  };

  return (
    <div className="min-h-screen w-full transition-colors duration-500 bg-light-bg dark:bg-dark-bg text-gray-800 dark:text-gray-200 relative z-10">
      <ThreeBackground />
      <CursorFollower />
      <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <FloatingNav navLinks={NAV_LINKS} />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/*" element={<Portfolio />} />
    </Routes>
  );
};

export default App;
