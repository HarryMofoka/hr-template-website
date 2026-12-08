import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

const OFFICES = [
    { city: 'Johannesburg', region: 'South Africa HQ', specialists: '38', roles: '95+' },
    { city: 'Cape Town', region: 'Western Cape Hub', specialists: '24', roles: '62+' },
    { city: 'Durban', region: 'KZN Logistics Desk', specialists: '16', roles: '41+' },
    { city: 'Pretoria', region: 'Engineering & Public Sector', specialists: '14', roles: '35+' },
    { city: 'London', region: 'UK & EMEA Corridor', specialists: '19', roles: '48+' },
    { city: 'Berlin', region: 'DACH Industrial Hub', specialists: '15', roles: '36+' },
    { city: 'Dubai', region: 'MENA Infrastructure Hub', specialists: '18', roles: '44+' },
    { city: 'Singapore', region: 'APAC Supply Chain Hub', specialists: '12', roles: '29+' },
];

const Network = () => {
    return (
        <div className="pt-20">
            <title>Global Network — For The People</title>
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-slate-950">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=2000&q=80"
                        alt="Global recruitment team"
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
                        Global <span className="text-blue-500">Network</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-slate-400 text-lg max-w-2xl mx-auto"
                    >
                        Rooted in South Africa with connected desks across 8 key industrial hubs.
                    </motion.p>
                </div>
            </section>

            <section className="py-24 max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {OFFICES.map((office, index) => (
                        <motion.div
                            key={office.city}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.05 }}
                            className="p-6 border border-white/5 bg-slate-900/40 hover:bg-blue-900/10 transition-colors group"
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <MapPin className="text-blue-500 w-5 h-5 group-hover:scale-110 transition-transform" aria-hidden="true" />
                                <h2 className="text-xl text-white font-semibold uppercase">{office.city}</h2>
                            </div>
                            <p className="text-slate-400 text-xs font-tech uppercase tracking-wider mb-3">
                                {office.region}
                            </p>
                            <p className="text-slate-500 text-sm">
                                Recruitment Specialists: {office.specialists} <br />
                                Active Roles: {office.roles}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Network;
