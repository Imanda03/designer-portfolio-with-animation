
import React from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import AnimatedText from './AnimatedText';
import { INITIAL_PROFILE } from '../constants';

const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
    }
};

const Hero: React.FC = () => {
  const profile = INITIAL_PROFILE;
  const x = useMotionValue(200);
  const y = useMotionValue(200);

  const rotateX = useTransform(y, [0, 400], [10, -10]);
  const rotateY = useTransform(x, [0, 400], [-10, 10]);

  function handleMouse(event: React.MouseEvent) {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left);
    y.set(event.clientY - rect.top);
  }

  function handleMouseLeave() {
    x.set(200);
    y.set(200);
  }

  return (
    <section id="home" className="relative min-h-screen w-full flex items-center justify-center overflow-hidden pt-40 pb-20 md:pt-32">
      {/* Dynamic Background Glows */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-brand-accent/20 rounded-full blur-[120px] pointer-events-none mix-blend-screen animate-pulse-slow"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-brand-secondary/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen" style={{ animationDelay: '2s' }}></div>

      <div className="container mx-auto px-6 md:px-12 lg:px-20 flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-8">
        
        {/* Text Content */}
        <div className="z-10 text-center lg:text-left lg:w-3/5">
          <motion.div 
            initial={{y: 40, opacity: 0}} 
            animate={{y: 0, opacity: 1}} 
            transition={{duration: 0.8, ease: [0.16, 1, 0.3, 1]}}
            className="pl-2"
          >
            <div className="inline-flex items-center gap-3 px-5 py-2 mb-8 rounded-full border border-brand-accent/30 bg-brand-accent/5 backdrop-blur-md shadow-neo-purple transition-all duration-300 hover:shadow-[0_0_25px_rgba(168,85,247,0.6)] cursor-default">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-accent"></span>
                </span>
                <span className="text-brand-accent text-xs font-bold tracking-[0.2em] uppercase text-shadow-sm">Available for work</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight leading-[1.1] mb-6">
              <span className="text-gray-100 block lg:inline-block mr-0 lg:mr-4 drop-shadow-md">Hello, I'm</span>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-accent via-white to-brand-secondary animate-shine bg-[length:200%_auto] drop-shadow-[0_0_30px_rgba(139,92,246,0.5)] block lg:inline-block mt-2 lg:mt-0">
                {profile.name}
              </span>
            </h1>
          </motion.div>
          
          <div className="mt-4 flex flex-col items-center lg:items-start pl-2">
             <AnimatedText 
                text={profile.title} 
                el="h2" 
                className="text-2xl md:text-3xl lg:text-4xl text-gray-300 font-bold tracking-wide" 
            />
             <motion.div 
                initial={{ width: 0 }} 
                animate={{ width: 120 }} 
                className="h-1.5 bg-gradient-to-r from-brand-secondary to-brand-accent mt-5 rounded-full shadow-neo-cyan"
                transition={{ duration: 1.5, delay: 0.6, ease: "circOut" }} 
             />
          </div>

          <motion.p 
            className="mt-10 text-lg md:text-xl text-gray-400 font-light max-w-2xl mx-auto lg:mx-0 leading-relaxed pl-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            {profile.tagline}
          </motion.p>
          
          <motion.div 
            className="mt-12 flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-6 pl-2"
            initial={{y: 40, opacity: 0}}
            animate={{y: 0, opacity: 1}}
            transition={{delay: 1, duration: 0.8, ease: "backOut"}}
          >
            <motion.a
              href="#projects"
              onClick={(e) => handleScroll(e, '#projects')}
              className="px-10 py-4 rounded-2xl font-bold text-white bg-gradient-to-r from-brand-accent to-brand-dark shadow-neo-purple border border-white/10 relative overflow-hidden group w-full sm:w-auto text-center"
              whileHover={{ scale: 1.05, shadow: "0 0 40px rgba(168,85,247,0.6)" }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                View My Work
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
              </span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </motion.a>
            <motion.a
              href="#contact"
              onClick={(e) => handleScroll(e, '#contact')}
              className="px-10 py-4 rounded-2xl font-bold text-white border border-white/10 bg-white/5 backdrop-blur-xl hover:bg-white/10 hover:border-brand-secondary/50 hover:shadow-neo-cyan transition-all duration-300 w-full sm:w-auto text-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Me
            </motion.a>
          </motion.div>
        </div>

        {/* 3D/Image Interactive Area */}
        <motion.div 
            className="lg:w-2/5 w-full flex justify-center lg:justify-end"
            onMouseMove={handleMouse}
            onMouseLeave={handleMouseLeave}
            style={{ perspective: 1200 }}
            initial={{ opacity: 0, scale: 0.8, rotateY: -30 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        >
            <motion.div
                style={{ rotateX, rotateY }}
                className="relative w-72 h-72 md:w-[28rem] md:h-[28rem] lg:w-[32rem] lg:h-[32rem] cursor-grab active:cursor-grabbing z-20"
            >
                {/* Glowing Rings - Enhanced for Neo */}
                <div className="absolute inset-[-15px] border-2 border-brand-accent/50 rounded-full animate-[spin_10s_linear_infinite] shadow-neo-purple" style={{ borderRadius: '38% 62% 63% 37% / 41% 44% 56% 59%' }}></div>
                <div className="absolute inset-[-35px] border border-brand-secondary/40 rounded-full animate-[spin_15s_linear_infinite_reverse] shadow-neo-cyan" style={{ borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' }}></div>
                
                {/* Main Card */}
                <div className="relative w-full h-full rounded-[3rem] p-3 bg-gradient-to-br from-white/10 to-transparent border border-white/20 backdrop-blur-md shadow-2xl">
                     <div className="w-full h-full rounded-[2.5rem] overflow-hidden relative group shadow-inner">
                        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/90 via-transparent to-transparent z-10 opacity-70"></div>
                        <img
                            src={profile.heroImage}
                            alt={profile.name}
                            className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-1000 ease-out grayscale-[20%] group-hover:grayscale-0"
                        />
                     </div>
                </div>
            </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
