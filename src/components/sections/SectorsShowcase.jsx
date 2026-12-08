import React from 'react';
import { motion } from 'framer-motion';
import { HardHat, Truck, Code } from 'lucide-react';

const SECTORS_DATA = [
    {
        id: 'tech',
        title: 'High-Tech & IT',
        Icon: Code,
        reverse: false,
        items: [
            'Software Development & DevOps',
            'Data Science & AI',
            'Cybersecurity Infrastructure',
            'Embedded Systems',
        ],
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
        alt: 'High-tech engineering hardware circuit',
    },
    {
        id: 'construction',
        title: 'Construction & Engineering',
        Icon: HardHat,
        reverse: true,
        items: [
            'Project Management',
            'Civil Engineering',
            'Architecture & Design',
            'Site Safety & Operations',
        ],
        image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80',
        alt: 'Commercial construction and civil engineering site',
    },
    {
        id: 'logistics',
        title: 'Logistics & Supply Chain',
        Icon: Truck,
        reverse: false,
        items: [
            'Supply Chain Management',
            'Warehouse Operations',
            'Fleet Management Support',
            'Procurement Strategy',
        ],
        image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
        alt: 'Industrial logistics warehouse and distribution hub',
    },
];

const SectorsShowcase = ({ compact = false, bordered = false }) => {
    return (
        <section className={`py-24 max-w-7xl mx-auto px-6 space-y-24 ${bordered ? 'border-b border-white/5' : ''}`}>
            {SECTORS_DATA.map((sector) => {
                const { id, title, reverse, items, image, alt } = sector;
                const visibleItems = compact ? items.slice(0, 3) : items;
                return (
                    <motion.div
                        key={id}
                        initial={{ opacity: 0, x: reverse ? 50 : -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className={`flex flex-col ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12`}
                    >
                        <div className="flex-1">
                            <sector.Icon className="w-12 h-12 text-blue-500 mb-6" aria-hidden="true" />
                            <h2 className="text-4xl text-white font-semibold uppercase mb-6">{title}</h2>
                            <ul className="space-y-4 text-slate-400">
                                {visibleItems.map((item) => (
                                    <li key={item} className="flex items-center gap-3">
                                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="flex-1 h-80 w-full overflow-hidden border border-white/10 group bg-slate-900">
                            <img
                                src={image}
                                alt={alt}
                                loading="lazy"
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                            />
                        </div>
                    </motion.div>
                );
            })}
        </section>
    );
};

export default SectorsShowcase;
