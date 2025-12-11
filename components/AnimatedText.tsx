import React from 'react';
import { motion, Variants } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  // Fix: Replaced `keyof JSX.IntrinsicElements` with `React.ElementType` to resolve "Cannot find namespace 'JSX'" error.
  el?: React.ElementType;
  className?: string;
  stagger?: number;
  once?: boolean;
}

const containerVariants: Variants = {
  visible: (i: number = 1) => ({
    transition: { staggerChildren: i, delayChildren: 0 },
  }),
};

const childVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
    transition: { type: 'spring', damping: 12, stiffness: 200 },
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', damping: 12, stiffness: 200 },
  },
};

const AnimatedText: React.FC<AnimatedTextProps> = ({ text, el: Wrapper = 'p', className, stagger = 0.03, once = true }) => {
  return (
    <Wrapper className={className}>
      <motion.span
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once }}
        custom={stagger}
        aria-label={text}
      >
        {text.split(' ').map((word, index) => (
          <motion.span
            key={index}
            variants={childVariants}
            className="inline-block mr-[0.25em]"
            aria-hidden="true"
          >
            {word}
          </motion.span>
        ))}
      </motion.span>
    </Wrapper>
  );
};

export default AnimatedText;
