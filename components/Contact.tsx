
import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';
import { INITIAL_PROFILE } from '../constants';
import AnimatedText from './AnimatedText';

const SocialIcon = ({ type }: { type: string }) => {
    let iconPath = "";
    switch(type) {
        case 'linkedin': 
            iconPath = "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z";
            break;
        case 'behance':
            iconPath = "M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.075.506.108 1.05.099 1.6h-7.975c.12 1.874 1.502 2.695 3.29 2.695 1.787 0 2.929-1.129 3.192-1.872l1.218.746zm-5.141-5.308c-1.602 0-2.581 1.258-2.656 2.308h5.271c-.08-1.536-1.077-2.308-2.615-2.308zm-13.585-6.13h-5v14h5.267c2.813 0 4.711-1.323 4.711-3.829 0-1.636-1.071-2.699-2.261-3.097 1.116-.395 2.01-1.427 2.01-2.738 0-2.34-1.928-3.336-4.727-3.336zm-2.025 4h2.525c1.083 0 1.643.511 1.643 1.503s-.56 1.503-1.643 1.503h-2.525v-3.006zm0 5.14h2.726c1.233 0 1.95.534 1.95 1.635 0 1.1-.717 1.635-1.95 1.635h-2.726v-3.27z";
            break;
        case 'dribbble':
            iconPath = "M12 24c6.627 0 12-5.373 12-12s-5.373-12-12-12-12 5.373-12 12 5.373 12 12 12zm6.591-15.556c-2.079-1.565-4.814-1.916-6.84-1.892.203-.965.376-1.973.504-3.007 2.768 1.112 5.289 2.909 6.336 4.899zm-6.236-8.239c-.111.912-.267 1.802-.455 2.659-2.384-.282-5.327-.089-7.859.957 1.329-2.23 3.619-3.799 6.273-4.148-1.011 2.298-2.32 4.195-3.843 5.568.188.082.38.16.574.234 1.053-.949 2.158-2.001 3.269-5.802zm-10.156 8.35c2.405-1.039 5.207-1.282 7.498-1.037.931 2.508 1.164 5.438.568 8.273-3.696-1.272-6.521-4.04-8.066-7.236zm9.358 7.373c.531-2.592.348-5.263-.44-7.585 1.996-.002 4.63.366 6.574 1.905-1.216 3.447-4.027 6.096-7.519 7.031-.568-1.026-1.218-2.149-1.986-3.328 3.511-1.258 6.012-3.882 7.005-7.143-.889 1.166-1.921 2.193-3.047 3.037-1.127 2.531-1.944 5.166-2.42 7.785.143.01.287.017.433.017 3.238 0 6.177-1.275 8.291-3.351z";
            break;
        case 'instagram':
             iconPath = "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.069-4.85.069-3.204 0-3.584-.012-4.849-.069-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z";
             break;
        default: return null;
    }

    return (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d={iconPath} /></svg>
    )
}

const Contact: React.FC = () => {
    const profile = INITIAL_PROFILE;

    const socialLinks = [
        { type: 'behance', url: profile.behance, label: 'Behance', color: 'hover:text-[#1769ff]', shadow: 'hover:shadow-[0_0_20px_rgba(23,105,255,0.8)]' },
        { type: 'dribbble', url: profile.dribbble, label: 'Dribbble', color: 'hover:text-[#ea4c89]', shadow: 'hover:shadow-[0_0_20px_rgba(234,76,137,0.8)]' },
        { type: 'linkedin', url: profile.linkedin, label: 'LinkedIn', color: 'hover:text-[#0077b5]', shadow: 'hover:shadow-[0_0_20px_rgba(0,119,181,0.8)]' },
        { type: 'instagram', url: profile.instagram, label: 'Instagram', color: 'hover:text-[#E1306C]', shadow: 'hover:shadow-[0_0_20px_rgba(225,48,108,0.8)]' },
    ].filter(link => link.url);

    return (
        <div className="text-center relative px-6 md:px-12 lg:px-20">
            {/* Background Glows */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-accent/5 rounded-full blur-[120px] pointer-events-none -z-10"></div>

            <AnimatedText text="Let's Collaborate" el="h2" className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 drop-shadow-xl" />
            <p className="text-gray-400 mb-12 max-w-2xl mx-auto text-lg font-light leading-relaxed">
                Ready to elevate your digital presence? Whether you have a project in mind or just want to say hi, I'm always open to new opportunities.
            </p>
            
            <motion.div 
                className="max-w-3xl mx-auto p-8 md:p-12 bg-[#0a0a0f] border border-white/10 rounded-[2.5rem] backdrop-blur-2xl shadow-2xl relative overflow-hidden group hover:border-brand-accent/30 transition-all duration-500"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <div className="absolute top-0 right-0 w-40 h-40 bg-brand-secondary/10 rounded-full blur-[60px] -mr-10 -mt-10 group-hover:bg-brand-secondary/20 transition-all"></div>
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-brand-accent/10 rounded-full blur-[60px] -ml-10 -mb-10 group-hover:bg-brand-accent/20 transition-all"></div>

                <form action="#" method="POST" className="space-y-6 text-left relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Name</label>
                            <motion.input 
                                type="text" 
                                name="name" 
                                placeholder="John Doe" 
                                required 
                                className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-brand-accent/70 focus:bg-white/10 text-gray-200 placeholder-gray-600 transition-all duration-300 focus:shadow-neo-purple"
                                whileFocus={{ scale: 1.01 }}
                            />
                        </div>
                        <div className="space-y-2">
                             <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Email</label>
                            <motion.input 
                                type="email" 
                                name="email" 
                                placeholder="john@example.com" 
                                required 
                                className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-brand-accent/70 focus:bg-white/10 text-gray-200 placeholder-gray-600 transition-all duration-300 focus:shadow-neo-purple"
                                whileFocus={{ scale: 1.01 }}
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                         <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Message</label>
                        <motion.textarea 
                            name="message" 
                            placeholder="Tell me about your project..." 
                            rows={5} 
                            required 
                            className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-brand-accent/70 focus:bg-white/10 text-gray-200 placeholder-gray-600 transition-all duration-300 resize-none focus:shadow-neo-purple"
                            whileFocus={{ scale: 1.01 }}
                        />
                    </div>
                    <motion.button 
                        type="submit" 
                        className="w-full px-8 py-5 rounded-2xl font-bold text-white bg-gradient-to-r from-brand-accent to-brand-dark shadow-neo-purple hover:shadow-[0_0_40px_rgba(139,92,246,0.6)] mt-4 tracking-wide uppercase text-sm border border-white/10"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        Send Message
                    </motion.button>
                </form>
            </motion.div>

            <div className="mt-24">
                <p className="mb-8 text-gray-500 font-bold uppercase tracking-[0.3em] text-[10px]">Connect With Me</p>
                <div className="flex justify-center items-center gap-6 flex-wrap">
                    {socialLinks.map((link, index) => (
                        <motion.a 
                            key={index}
                            href={link.url} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            whileHover={{ y: -5, scale: 1.05 }} 
                            whileTap={{ scale: 0.95 }}
                            className={`flex items-center gap-3 px-6 py-3 bg-white/5 backdrop-blur-sm rounded-full text-gray-300 border border-white/10 transition-all duration-300 ${link.color} ${link.shadow} hover:bg-white/10 hover:border-white/20 group`}
                        >
                            <SocialIcon type={link.type} />
                            <span className="text-sm font-semibold">{link.label}</span>
                        </motion.a>
                    ))}
                </div>
                <div className="mt-12">
                     <a href={`mailto:${profile.email}`} className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white hover:from-brand-accent hover:to-brand-secondary transition-all duration-300 hover:drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]">
                        {profile.email}
                    </a>
                </div>
            </div>
        </div>
    );
};

export default SectionWrapper(Contact, 'contact');
