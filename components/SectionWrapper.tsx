
import React from 'react';
import { motion } from 'framer-motion';

const SectionWrapper = <P extends object>(Component: React.ComponentType<P>, idName: string) => {
  const WrappedComponent: React.FC<P> = (props) => {
    return (
      <motion.section
        id={idName}
        className="container mx-auto py-20 md:py-32 overflow-hidden"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }} // Trigger slightly earlier
        variants={{
          hidden: { opacity: 0, y: 80 },
          show: {
            opacity: 1,
            y: 0,
            transition: {
              type: 'spring',
              stiffness: 45, // Softer spring
              damping: 20, // More damping for "smoothness"
              mass: 1.2, // Heavier feel
              delay: 0.1,
            },
          },
        }}
      >
        <Component {...props} />
      </motion.section>
    );
  };
  
  WrappedComponent.displayName = `SectionWrapper(${Component.displayName || Component.name || 'Component'})`;
  
  return WrappedComponent;
};

export default SectionWrapper;
