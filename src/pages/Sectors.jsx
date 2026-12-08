import React from 'react';
import { motion } from 'framer-motion';
import SectorsShowcase from '../components/sections/SectorsShowcase';

const Sectors = () => {
    return (
        <div className="pt-20">
            <title>Sectors — For The People</title>
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-slate-950">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=80"
                        alt="Industrial sector skyline"
                        className="w-full h-full object-cover opacity-30 filter grayscale contrast-125"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#020408] via-[#020408]/60 to-transparent"></div>
                </div>
                <div className="relative z-10 text-center px-6">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-7xl font-semibold text-white tracking-tighter uppercase mb-4"
                    >
                        Focused <span className="text-blue-500">Sectors</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-slate-400 text-lg max-w-2xl mx-auto"
                    >
                        Deep specialization in key industrial verticals.
                    </motion.p>
                </div>
            </section>

            <SectorsShowcase />
        </div>
    );
};

export default Sectors;
