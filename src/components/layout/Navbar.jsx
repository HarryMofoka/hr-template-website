import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Network, Menu, X } from 'lucide-react';
import MagneticButton from '../ui/MagneticButton';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (!isMobileMenuOpen) return undefined;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') setIsMobileMenuOpen(false);
        };
        window.addEventListener('keydown', onKeyDown);
        document.body.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', onKeyDown);
            document.body.style.overflow = '';
        };
    }, [isMobileMenuOpen]);

    return (
        <nav
            aria-label="Main navigation"
            className={`fixed top-0 left-0 w-full z-50 border-b border-white/5 transition-all duration-300 ${isScrolled ? 'bg-[#020408]/90 backdrop-blur-md' : 'bg-[#020408]/80 backdrop-blur-md'}`}
        >
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-2 group cursor-pointer z-50 relative">
                    <Network className="text-blue-500 w-6 h-6 group-hover:rotate-12 transition-transform duration-500" aria-hidden="true" />
                    <span className="font-tech text-lg tracking-[0.2em] font-semibold text-white uppercase">For The People</span>
                </Link>

                <div className="hidden md:flex items-center gap-8 font-tech text-xs tracking-widest text-slate-400 uppercase">
                    <Link to="/expertise" className="hover:text-blue-500 transition-colors duration-300">Expertise</Link>
                    <Link to="/sectors" className="hover:text-blue-500 transition-colors duration-300">Sectors</Link>
                    <Link to="/network" className="hover:text-blue-500 transition-colors duration-300">Network</Link>
                    <Link to="/candidates" className="hover:text-blue-500 transition-colors duration-300">Open Roles</Link>

                    <Link to="/partner">
                        <MagneticButton className="border border-white/20 px-6 py-2 text-white hover:border-blue-500 hover:text-blue-400 transition-colors duration-300 clip-diagonal">
                            Become a Partner
                        </MagneticButton>
                    </Link>
                </div>

                <button
                    type="button"
                    aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    aria-expanded={isMobileMenuOpen}
                    aria-controls="ftp-mobile-nav"
                    className="md:hidden text-white z-50 relative p-2"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X className="w-8 h-8 text-blue-500" aria-hidden="true" /> : <Menu className="w-8 h-8" aria-hidden="true" />}
                </button>

                {createPortal(
                    <AnimatePresence>
                        {isMobileMenuOpen && (
                            <motion.div
                                id="ftp-mobile-nav"
                                role="dialog"
                                aria-modal="true"
                                aria-label="Mobile navigation"
                                initial={{ y: '-100%' }}
                                animate={{ y: 0 }}
                                exit={{ y: '-100%' }}
                                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                                className="fixed inset-0 w-full h-[100dvh] bg-[#020408] z-[100] flex flex-col items-center justify-start pt-32 pb-10 overflow-y-auto md:hidden"
                            >
                                <button
                                    type="button"
                                    aria-label="Close navigation menu"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="absolute top-6 right-6 p-2 text-white/50 hover:text-white transition-colors"
                                >
                                    <X className="w-8 h-8" aria-hidden="true" />
                                </button>

                                <div className="flex flex-col items-center gap-8 font-tech text-xl tracking-widest text-white uppercase w-full">
                                    <Link to="/expertise" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-blue-500 transition-colors duration-300 py-2">Expertise</Link>
                                    <Link to="/sectors" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-blue-500 transition-colors duration-300 py-2">Sectors</Link>
                                    <Link to="/network" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-blue-500 transition-colors duration-300 py-2">Network</Link>
                                    <Link to="/candidates" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-blue-500 transition-colors duration-300 py-2">Open Roles</Link>
                                    <Link to="/partner" onClick={() => setIsMobileMenuOpen(false)} className="border border-white/20 px-10 py-4 text-white hover:border-blue-500 hover:text-blue-400 transition-colors duration-300 clip-diagonal bg-blue-600/10 mt-4 text-sm">
                                        Become a Partner
                                    </Link>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>,
                    document.body
                )}
            </div>
        </nav>
    );
};

export default Navbar;
