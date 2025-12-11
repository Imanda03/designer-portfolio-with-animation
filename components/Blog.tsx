
import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import SectionWrapper from './SectionWrapper';
import { BlogPost, BLOG_POSTS } from '../constants';
import AnimatedText from './AnimatedText';
import { cleanAndSanitizeHtml, getExcerpt } from '../utils';

// --- Blog Modal Component ---
const BlogModal: React.FC<{ post: BlogPost | null; onClose: () => void }> = ({ post, onClose }) => {
    useEffect(() => {
        if (post) {
            document.body.style.overflow = 'hidden';
            document.title = `${post.title} | Kabita Amgain`;
        } else {
            document.body.style.overflow = 'auto';
            document.title = 'Kabita Amgain | UI/UX Designer';
        }
        return () => {
            document.body.style.overflow = 'auto';
            document.title = 'Kabita Amgain | UI/UX Designer';
        };
    }, [post]);

    if (!post) return null;

    return createPortal(
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/90 backdrop-blur-xl z-[100] flex justify-center items-end md:items-center p-0 md:p-4 lg:p-8"
                onClick={onClose}
            >
                <motion.div
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: '100%', opacity: 0 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                    className="relative bg-[#0b0c15] w-full max-w-5xl h-[95vh] md:h-[90vh] rounded-t-3xl md:rounded-3xl overflow-hidden border border-white/10 shadow-2xl flex flex-col isolate"
                    onClick={(e) => e.stopPropagation()}
                >
                     {/* Sticky Header / Close Button */}
                    <div className="absolute top-0 left-0 w-full z-50 flex justify-between items-center p-6 pointer-events-none">
                        <div className="pointer-events-auto">
                            {/* Optional: Add a small back button or logo here if needed */}
                        </div>
                        <button 
                            onClick={onClose} 
                            aria-label="Close article" 
                            className="pointer-events-auto p-3 bg-black/50 backdrop-blur-md border border-white/10 rounded-full text-white hover:bg-brand-accent hover:text-white transition-all duration-300 shadow-lg group"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 group-hover:rotate-90 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {/* Scrollable Content */}
                    <div className="flex-1 overflow-y-auto scrollbar-hide">
                         {/* Hero Image */}
                        <div className="relative h-72 md:h-96 w-full">
                            <img 
                                src={post.image} 
                                alt={post.title} 
                                className="w-full h-full object-cover"
                                onError={(e) => { e.currentTarget.src = 'https://placehold.co/1200x600/1e1e2a/FFF?text=Image+Not+Found'; }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0b0c15]/50 to-[#0b0c15]" />
                        </div>

                        {/* Article Content */}
                        <div className="px-6 md:px-12 lg:px-20 pb-20 -mt-32 relative z-10">
                            <div className="max-w-3xl mx-auto">
                                <motion.div 
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="mb-10"
                                >
                                    <div className="flex flex-wrap items-center gap-4 mb-6">
                                        <span className="px-4 py-1.5 rounded-full bg-brand-accent/20 border border-brand-accent/30 text-brand-secondary text-xs font-bold tracking-widest uppercase">
                                            Insight
                                        </span>
                                        <span className="text-gray-400 text-sm font-medium flex items-center gap-2">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                                            {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                                        </span>
                                    </div>
                                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-8 tracking-tight drop-shadow-xl">
                                        {post.title}
                                    </h1>
                                </motion.div>
                                
                                <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-12"></div>

                                <div
                                    className="blog-content-view prose prose-invert prose-lg md:prose-xl max-w-none
                                    prose-headings:font-bold prose-headings:text-white prose-headings:tracking-tight
                                    prose-p:text-gray-300 prose-p:leading-8 prose-p:font-light
                                    prose-a:text-brand-secondary prose-a:font-medium prose-a:no-underline prose-a:border-b prose-a:border-brand-secondary/30 hover:prose-a:border-brand-secondary hover:prose-a:text-brand-accent prose-a:transition-all
                                    prose-strong:text-white prose-strong:font-bold
                                    prose-blockquote:border-l-4 prose-blockquote:border-brand-accent prose-blockquote:bg-white/5 prose-blockquote:py-4 prose-blockquote:px-8 prose-blockquote:rounded-r-xl prose-blockquote:italic prose-blockquote:text-gray-200
                                    prose-img:rounded-3xl prose-img:shadow-2xl prose-img:border prose-img:border-white/5
                                    prose-ul:list-disc prose-ul:pl-6 prose-ol:list-decimal prose-ol:pl-6
                                    prose-li:text-gray-300 prose-li:marker:text-brand-accent
                                    prose-code:text-brand-secondary prose-code:bg-white/5 prose-code:px-2 prose-code:py-0.5 prose-code:rounded-md prose-code:before:content-none prose-code:after:content-none
                                    "
                                    dangerouslySetInnerHTML={{ __html: cleanAndSanitizeHtml(post.content) }}
                                />
                                
                                <div className="mt-16 pt-10 border-t border-white/10 text-center">
                                    <p className="text-gray-500 italic text-sm">Thanks for reading!</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>,
        document.body
    );
};

// --- Blog Card Component ---
const BlogCard: React.FC<{ post: BlogPost; onClick: () => void }> = ({ post, onClick }) => {
    const cardVariants: Variants = {
        hidden: { y: 30, opacity: 0 },
        show: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } },
    };

    const excerpt = getExcerpt(post.content);

    return (
        <motion.div
            variants={cardVariants}
            className="group relative flex flex-col h-full rounded-3xl bg-dark-card border border-white/5 hover:border-brand-accent/30 overflow-hidden transition-all duration-500 shadow-lg hover:shadow-glow-sm cursor-pointer"
            onClick={onClick}
            whileHover={{ y: -8 }}
        >
            <div className="relative h-64 overflow-hidden">
                <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                    onError={(e) => { e.currentTarget.src = 'https://placehold.co/600x400/1e1e2a/FFF?text=Image+Not+Found'; }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-card via-dark-card/20 to-transparent opacity-90" />
                <div className="absolute top-4 left-4 z-10">
                     <span className="px-3 py-1 bg-black/60 backdrop-blur-md rounded-full text-xs font-bold text-white border border-white/10 shadow-lg">
                        {new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                     </span>
                </div>
            </div>
            
            <div className="p-8 flex flex-col flex-grow relative -mt-12 z-10">
                 <div className="w-14 h-14 bg-dark-bg rounded-2xl border border-white/10 flex items-center justify-center mb-6 shadow-2xl group-hover:border-brand-accent/50 group-hover:scale-110 transition-all duration-300">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400 group-hover:text-brand-accent transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" /></svg>
                 </div>
                 
                <h3 className="text-2xl font-bold text-white mb-3 leading-tight group-hover:text-brand-secondary transition-colors line-clamp-2">{post.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed line-clamp-3 mb-6 flex-grow font-light tracking-wide">{excerpt}</p>
                
                <div className="flex items-center text-sm font-bold text-white mt-auto group-hover:text-brand-accent transition-colors uppercase tracking-widest text-xs">
                    Read Article 
                    <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                </div>
            </div>
        </motion.div>
    );
};


const Blog: React.FC = () => {
    const posts = BLOG_POSTS;
    const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
    
    const handleOpenModal = (post: BlogPost) => setSelectedPost(post);
    const handleCloseModal = () => setSelectedPost(null);

    return (
        <div className="relative px-4 md:px-8">
             <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl bg-brand-dark/5 rounded-full blur-[150px] pointer-events-none -z-10"></div>
            <div className="flex flex-col justify-center items-center gap-4 mb-16">
                <AnimatedText text="Design Insights" el="h2" className="text-4xl md:text-5xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400" />
                <p className="text-gray-400 text-center max-w-xl font-light text-lg">Thoughts on UI/UX, Design Systems, and the creative process.</p>
            </div>

            <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.1 }}
                transition={{ staggerChildren: 0.15 }}
            >
                {posts.length > 0 ? (
                    posts.map((post) => (
                        <BlogCard key={post._id} post={post} onClick={() => handleOpenModal(post)} />
                    ))
                ) : (
                    <div className="col-span-full text-center py-20 bg-white/5 rounded-3xl border border-white/10 border-dashed backdrop-blur-sm">
                        <p className="text-gray-400 text-lg">No insights published yet.</p>
                    </div>
                )}
            </motion.div>
            
            <BlogModal post={selectedPost} onClose={handleCloseModal} />
        </div>
    );
};

export default SectionWrapper(Blog, 'blog');
