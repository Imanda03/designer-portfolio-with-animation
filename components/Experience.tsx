
import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';
import { EXPERIENCES } from '../constants';
import AnimatedText from './AnimatedText';

const Experience: React.FC = () => {
    const experiences = EXPERIENCES;

    return (
        <div className="relative px-6 md:px-12 lg:px-20">
            <div className="absolute right-0 bottom-0 w-1/2 h-1/2 bg-brand-accent/5 rounded-full blur-[120px] pointer-events-none -z-10"></div>
            
            <div className="flex flex-col items-center mb-24 text-center">
                 <div className="inline-block px-4 py-1.5 mb-4 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm shadow-neo-cyan">
                    <span className="text-brand-secondary text-xs font-bold tracking-[0.2em] uppercase">Career Path</span>
                </div>
                <AnimatedText text="Professional Journey" el="h2" className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6" />
            </div>
            
            <div className="relative max-w-5xl mx-auto">
                {/* Glowing Timeline Bar - Neo Style */}
                <motion.div 
                  className="absolute left-[19px] md:left-1/2 top-0 h-full w-[3px] bg-gradient-to-b from-transparent via-brand-accent to-transparent md:-translate-x-1/2 shadow-[0_0_20px_#8b5cf6]" 
                  aria-hidden="true"
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: 'easeInOut' }}
                />
                
                <motion.div
                    className="space-y-16"
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ staggerChildren: 0.2 }}
                >
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            className={`relative flex flex-col md:flex-row gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                            variants={{
                                hidden: { opacity: 0, y: 50, filter: 'blur(5px)' },
                                show: { opacity: 1, y: 0, filter: 'blur(0px)' },
                            }}
                            transition={{ type: 'spring', stiffness: 50, damping: 20 }}
                        >
                            {/* Timeline Node - Neon */}
                            <div className="absolute left-[10px] md:left-1/2 top-0 md:-ml-3 z-20 mt-1.5">
                                <div className="w-6 h-6 rounded-full bg-[#050505] border-[3px] border-brand-accent relative shadow-neo-purple flex items-center justify-center">
                                    <div className="w-2 h-2 bg-white rounded-full shadow-[0_0_10px_white]"></div>
                                </div>
                            </div>
                            
                            {/* Spacer */}
                            <div className="hidden md:block md:w-1/2" />
                            
                            {/* Card */}
                            <div className="pl-12 md:pl-0 md:w-1/2 md:px-12">
                                <motion.div 
                                    className="bg-white/[0.02] backdrop-blur-md p-8 rounded-[1.5rem] border border-white/5 hover:border-brand-accent/50 transition-all duration-300 relative group shadow-lg hover:shadow-neo-purple"
                                    whileHover={{ y: -5, backgroundColor: 'rgba(255,255,255,0.04)' }}
                                >
                                    <div className="absolute -top-4 -right-4 w-20 h-20 bg-brand-secondary/10 rounded-full blur-xl group-hover:bg-brand-secondary/30 transition-all duration-500"></div>

                                    <div className="relative z-10">
                                         <div className="flex items-center justify-between mb-4">
                                            <h3 className="font-bold text-2xl text-white group-hover:text-brand-accent transition-colors drop-shadow-md">{exp.role}</h3>
                                            <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-white/5 border border-white/5 text-xs text-gray-400 font-mono group-hover:border-brand-secondary/30 group-hover:text-brand-secondary transition-all">
                                                {exp.period}
                                            </span>
                                         </div>
                                         <span className="text-brand-secondary font-semibold text-lg block mb-4 tracking-wide group-hover:text-cyan-300 transition-colors">{exp.company}</span>
                                         <span className="sm:hidden inline-block mb-4 px-3 py-1 rounded-full bg-white/5 border border-white/5 text-xs text-gray-400 font-mono">
                                                {exp.period}
                                         </span>
                                         <p className="text-gray-400 text-sm leading-7 font-light">{exp.description}</p>
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
};

export default SectionWrapper(Experience, 'experience');
