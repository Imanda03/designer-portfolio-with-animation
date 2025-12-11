import React from "react";
import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import { SKILLS, INITIAL_PROFILE, Skill } from "../constants";
import AnimatedText from "./AnimatedText";

const skillContainerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const skillItemVariants = {
  hidden: { x: -20, opacity: 0 },
  show: { x: 0, opacity: 1 },
};

const getSkillIcon = (name: string) => {
  // Deterministic pick based on name so icons look "random" but stable
  const icons: Array<() => React.ReactNode> = [
    () => (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        className="w-5 h-5"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 7l6 6-6 6" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 7l-6 6 6 6" />
      </svg>
    ),
    () => (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        className="w-5 h-5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 20l9-5-9-5-9 5 9 5z"
        />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 12V4" />
      </svg>
    ),
    () => (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        className="w-5 h-5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 15a4 4 0 004 4h10a4 4 0 004-4v-6a4 4 0 00-4-4H7a4 4 0 00-4 4v6z"
        />
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h8" />
      </svg>
    ),
    () => (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        className="w-5 h-5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M20 21v-2a4 4 0 00-3-3.87"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 21v-2a4 4 0 013-3.87"
        />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v10" />
      </svg>
    ),
    () => (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        className="w-5 h-5"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12h18" />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 6h18M3 18h18"
        />
      </svg>
    ),
    () => (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        className="w-5 h-5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7l3-7z"
        />
      </svg>
    ),
  ];

  let h = 0;
  for (let i = 0; i < name.length; i++) {
    h = (h << 5) - h + name.charCodeAt(i);
    h |= 0;
  }
  const idx = Math.abs(h) % icons.length;
  return icons[idx]();
};

const About: React.FC = () => {
  const profile = INITIAL_PROFILE;
  const skills = SKILLS;

  return (
    <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24 relative">
      {/* Decorative Background Blur */}
      <div className="absolute top-1/2 left-0 w-1/2 h-1/2 bg-brand-accent/5 rounded-full blur-[100px] pointer-events-none -z-10"></div>

      <motion.div
        className="w-full lg:w-2/5"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="relative w-72 h-72 lg:w-96 lg:h-96 mx-auto">
          <div className="absolute inset-0 bg-gradient-to-tr from-brand-accent to-brand-secondary rounded-2xl rotate-6 opacity-30 blur-lg transform scale-105"></div>
          <div className="relative w-full h-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
            <img
              src={profile.aboutImage}
              alt={profile.name}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 via-transparent to-transparent"></div>
          </div>
        </div>
      </motion.div>
      <motion.div
        className="w-full lg:w-3/5"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <AnimatedText
          text="About Me"
          el="h2"
          className="text-4xl md:text-5xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400"
        />
        <div className="prose prose-lg prose-invert text-gray-400 mb-10 leading-relaxed whitespace-pre-wrap">
          {profile.aboutBio}
        </div>
        <h3 className="text-xl font-bold mb-6 text-white flex items-center gap-2">
          <span className="w-8 h-1 bg-brand-accent rounded-full"></span>
          Design Toolkit
        </h3>
        <motion.ul
          className="grid grid-cols-2 md:grid-cols-3 gap-4"
          variants={skillContainerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          {skills.map((skill, index) => (
            <motion.li
              key={index}
              className="flex items-center gap-3 p-3 bg-white/5 border border-white/5 rounded-xl cursor-default group hover:bg-white/10 hover:border-brand-accent/30 transition-all duration-300"
              variants={skillItemVariants}
              whileHover={{ scale: 1.02 }}
            >
              <div className="p-2 rounded-lg bg-gradient-to-br from-brand-accent/20 to-brand-secondary/20 text-brand-secondary group-hover:text-white group-hover:from-brand-accent group-hover:to-brand-secondary transition-all duration-300 shadow-glow-sm">
                {getSkillIcon(skill.name)}
              </div>
              <span className="font-medium text-gray-300 text-sm group-hover:text-white transition-colors truncate">
                {skill.name}
              </span>
            </motion.li>
          ))}
        </motion.ul>
      </motion.div>
    </div>
  );
};

export default SectionWrapper(About, "about");
