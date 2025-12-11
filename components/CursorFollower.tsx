import React, { useState, useEffect } from 'react';
import { motion, Variants } from 'framer-motion';

const CursorFollower: React.FC = () => {
    const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
    const [isVisible, setIsVisible] = useState(false);
    const [isHovering, setIsHovering] = useState(false);

    useEffect(() => {
        if ('ontouchstart' in window) {
            return;
        }

        const mouseMove = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };

        const mouseEnter = () => setIsVisible(true);
        const mouseLeave = () => setIsVisible(false);

        const handleMouseOver = (e: MouseEvent) => {
            if (e.target instanceof Element && e.target.closest('a, button')) {
                setIsHovering(true);
            }
        };
        
        const handleMouseOut = (e: MouseEvent) => {
            if (e.target instanceof Element && e.target.closest('a, button')) {
                setIsHovering(false);
            }
        };

        window.addEventListener('mousemove', mouseMove);
        document.body.addEventListener('mouseenter', mouseEnter);
        document.body.addEventListener('mouseleave', mouseLeave);
        document.body.addEventListener('mouseover', handleMouseOver);
        document.body.addEventListener('mouseout', handleMouseOut);

        return () => {
            window.removeEventListener('mousemove', mouseMove);
            document.body.removeEventListener('mouseenter', mouseEnter);
            document.body.removeEventListener('mouseleave', mouseLeave);
            document.body.removeEventListener('mouseover', handleMouseOver);
            document.body.removeEventListener('mouseout', handleMouseOut);
        };
    }, []);
    
    const followerVariants: Variants = {
        default: {
            scale: 1,
            backgroundColor: "rgba(79, 70, 229, 0.5)",
            border: '0px solid #7dd3fc',
        },
        hover: {
            scale: 2.5,
            backgroundColor: "rgba(255, 255, 255, 0)",
            border: '2px solid #7dd3fc',
        }
    }

    return (
        <motion.div
            className="hidden md:block fixed top-0 left-0 rounded-full pointer-events-none z-50"
            style={{
                width: '32px',
                height: '32px',
                translateX: '-50%',
                translateY: '-50%',
            }}
            // Fix: Replaced `variants` with a direct `animate` object for dynamic values.
            // This is the correct pattern for this use case and resolves the TypeScript error
            // caused by misusing the variants API with frequently changing values.
            animate={{
                x: mousePosition.x,
                y: mousePosition.y,
                opacity: isVisible ? 1 : 0,
            }}
            transition={{ type: 'spring', stiffness: 500, damping: 30, mass: 1 }}
        >
            <motion.div
                className="w-full h-full rounded-full blur-md"
                variants={followerVariants}
                animate={isHovering ? 'hover' : 'default'}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            />
        </motion.div>
    );
};

export default CursorFollower;
