
import React from 'react';
import { motion, Variants } from 'framer-motion';
import SectionWrapper from './SectionWrapper';
import { CAMPAIGNS, Project } from '../constants';
import AnimatedText from './AnimatedText';

const cardVariants: Variants = {
    hidden: { y: 50, opacity: 0, scale: 0.95 },
    show: { 
        y: 0, 
        opacity: 1, 
        scale: 1,
        transition: {
            type: 'spring', 
            stiffness: 70,
            damping: 20,
            mass: 1
        }
    },
};

const ProjectCard: React.FC<Project> = ({ title, description, image, results, demoUrl }) => {
    return (
        <motion.div
            className="group relative rounded-[2rem] p-[1px] bg-gradient-to-b from-white/20 to-transparent hover:from-brand-accent hover:to-brand-secondary transition-colors duration-500 h-full flex"
            variants={cardVariants}
            whileHover={{ y: -10 }}
        >
             {/* Neo Glow Background for Hover */}
             <div className="absolute inset-0 rounded-[2rem] blur-xl bg-brand-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>

             <div className="relative h-full w-full flex flex-col bg-[#0b0c15]/95 backdrop-blur-xl rounded-[2rem] overflow-hidden shadow-2xl hover:shadow-neo-purple transition-shadow duration-500">
                {/* Image Section */}
                <div className="relative h-72 overflow-hidden border-b border-white/5">
                     <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c15] via-transparent to-transparent z-10 opacity-60 transition-opacity duration-300 group-hover:opacity-40"></div>
                     <div className="absolute inset-0 bg-brand-accent/10 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
                     
                     <img 
                        src={image} 
                        alt={title} 
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out" 
                     />
                     
                     <div className="absolute top-4 right-4 z-20 translate-x-12 group-hover:translate-x-0 transition-transform duration-300 ease-out">
                        <a 
                            href={demoUrl} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-md text-black flex items-center justify-center hover:bg-brand-accent hover:text-white transition-colors shadow-neo-white"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </a>
                     </div>
                </div>
                
                {/* Content Section */}
                <div className="p-8 flex flex-col flex-grow relative shadow-neo-inset">
                     <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-brand-accent group-hover:to-brand-secondary transition-all duration-300 drop-shadow-sm">{title}</h3>
                     <p className="text-gray-400 mb-6 text-sm leading-7 font-light line-clamp-3">{description}</p>
                     
                     {results && results.length > 0 && (
                         <div className="mt-auto pt-4 border-t border-white/5">
                             <div className="flex flex-wrap gap-2">
                                 {results.map((res, i) => (
                                     <span key={i} className="text-[10px] font-bold uppercase tracking-wider text-gray-300 bg-white/5 border border-white/5 px-3 py-1.5 rounded-lg group-hover:border-brand-accent/50 group-hover:bg-brand-accent/10 group-hover:text-brand-accent transition-all duration-300">
                                         {res}
                                     </span>
                                 ))}
                             </div>
                         </div>
                     )}
                </div>
            </div>
        </motion.div>
    );
};

const Projects: React.FC = () => {
    const projects = CAMPAIGNS;

    return (
        <div className="relative px-6 md:px-12 lg:px-20">
             {/* Decorative Background */}
             <div className="absolute top-1/2 left-1/4 w-[800px] h-[800px] bg-brand-secondary/5 rounded-full blur-[150px] pointer-events-none -z-10 translate-y-[-50%]"></div>

            <div className="text-center mb-24">
                <div className="inline-block px-4 py-1.5 mb-4 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm shadow-neo-purple">
                    <span className="text-brand-accent text-xs font-bold tracking-[0.2em] uppercase text-shadow-sm">Portfolio</span>
                </div>
                <AnimatedText text="Selected Works" el="h2" className="text-4xl md:text-5xl lg:text-7xl font-black text-center text-white mb-6 drop-shadow-2xl"/>
                <p className="text-gray-400 max-w-2xl mx-auto font-light text-lg">A showcase of projects where strategy meets stunning design.</p>
            </div>

            <motion.div
                className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16 lg:gap-x-16 lg:gap-y-20"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.1 }}
                transition={{ staggerChildren: 0.15 }}
            >
                {projects.map((project, index) => (
                    <ProjectCard key={index} {...project} />
                ))}
            </motion.div>
        </div>
    );
};

export default SectionWrapper(Projects, 'projects');
