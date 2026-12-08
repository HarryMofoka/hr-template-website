import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone } from 'lucide-react';
import { submitCompanyInquiry } from '../services/api';

const INITIAL_FORM = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    details: '',
    popiaConsent: false,
};

const Companies = () => {
    const [form, setForm] = useState(INITIAL_FORM);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [receipt, setReceipt] = useState(null);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSubmitting(true);
        try {
            const res = await submitCompanyInquiry(form);
            setReceipt(res);
            setForm(INITIAL_FORM);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Unable to submit inquiry.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="pt-20">
            <title>For Companies — For The People</title>
            <section className="relative h-[50vh] flex items-center justify-center overflow-hidden bg-slate-950">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=2000&q=80"
                        alt="Corporate hiring strategy meeting"
                        className="w-full h-full object-cover opacity-20 filter grayscale contrast-125"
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
                        For <span className="text-blue-500">Companies</span>
                    </motion.h1>
                </div>
            </section>

            <section className="py-24 max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    <div>
                        <h2 className="text-3xl text-white font-semibold uppercase mb-8">Partner With Us</h2>
                        <p className="text-slate-400 mb-12 leading-relaxed">
                            We provide bespoke recruitment solutions tailored to the unique needs of your business.
                            Contact our team to discuss how we can help you build your workforce.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-start gap-6">
                                <Mail className="text-blue-500 w-6 h-6 mt-1" aria-hidden="true" />
                                <div>
                                    <h3 className="text-white font-semibold uppercase mb-1">Email Us</h3>
                                    <a href="mailto:companies@forthepeople.co.za" className="text-slate-400 hover:text-blue-400">
                                        companies@forthepeople.co.za
                                    </a>
                                </div>
                            </div>
                            <div className="flex items-start gap-6">
                                <Phone className="text-blue-500 w-6 h-6 mt-1" aria-hidden="true" />
                                <div>
                                    <h3 className="text-white font-semibold uppercase mb-1">Call Us</h3>
                                    <a href="tel:+27109876543" className="text-slate-400 hover:text-blue-400">
                                        +27 10 987 6543
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-900/30 p-8 border border-white/10">
                        {receipt ? (
                            <div role="status" aria-live="polite" className="py-10 text-center space-y-4">
                                <p className="font-tech text-xs text-blue-400 uppercase tracking-widest">
                                    Reference: {receipt.referenceId}
                                </p>
                                <h3 className="text-2xl text-white font-semibold uppercase">Inquiry Received</h3>
                                <p className="text-slate-400 text-sm">
                                    Thank you. A specialist account director will contact you within 48 hours.
                                </p>
                                <button
                                    type="button"
                                    onClick={() => setReceipt(null)}
                                    className="px-6 py-2 border border-white/20 text-xs font-tech uppercase tracking-widest text-white hover:border-blue-500"
                                >
                                    Submit Another Inquiry
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                                {error && (
                                    <div role="alert" className="p-3 bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
                                        {error}
                                    </div>
                                )}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div>
                                        <label htmlFor="comp-first" className="block text-xs font-tech text-slate-500 uppercase tracking-widest mb-2">First Name</label>
                                        <input id="comp-first" name="firstName" type="text" required value={form.firstName} onChange={handleChange} className="w-full bg-[#020408] border border-white/10 p-3 text-white focus:border-blue-500 focus:outline-none transition-colors" />
                                    </div>
                                    <div>
                                        <label htmlFor="comp-last" className="block text-xs font-tech text-slate-500 uppercase tracking-widest mb-2">Last Name</label>
                                        <input id="comp-last" name="lastName" type="text" required value={form.lastName} onChange={handleChange} className="w-full bg-[#020408] border border-white/10 p-3 text-white focus:border-blue-500 focus:outline-none transition-colors" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div>
                                        <label htmlFor="comp-email" className="block text-xs font-tech text-slate-500 uppercase tracking-widest mb-2">Work Email</label>
                                        <input id="comp-email" name="email" type="email" required value={form.email} onChange={handleChange} className="w-full bg-[#020408] border border-white/10 p-3 text-white focus:border-blue-500 focus:outline-none transition-colors" />
                                    </div>
                                    <div>
                                        <label htmlFor="comp-phone" className="block text-xs font-tech text-slate-500 uppercase tracking-widest mb-2">Phone (Optional)</label>
                                        <input id="comp-phone" name="phone" type="tel" value={form.phone} onChange={handleChange} className="w-full bg-[#020408] border border-white/10 p-3 text-white focus:border-blue-500 focus:outline-none transition-colors" />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="comp-company" className="block text-xs font-tech text-slate-500 uppercase tracking-widest mb-2">Company Name</label>
                                    <input id="comp-company" name="company" type="text" required value={form.company} onChange={handleChange} className="w-full bg-[#020408] border border-white/10 p-3 text-white focus:border-blue-500 focus:outline-none transition-colors" />
                                </div>

                                <div>
                                    <label htmlFor="comp-details" className="block text-xs font-tech text-slate-500 uppercase tracking-widest mb-2">Requirement Details</label>
                                    <textarea id="comp-details" name="details" rows="4" required value={form.details} onChange={handleChange} className="w-full bg-[#020408] border border-white/10 p-3 text-white focus:border-blue-500 focus:outline-none transition-colors"></textarea>
                                </div>

                                <label className="flex items-start gap-2 text-xs text-slate-400 cursor-pointer">
                                    <input type="checkbox" name="popiaConsent" checked={form.popiaConsent} onChange={handleChange} className="mt-1" />
                                    <span>I consent to For The People processing my contact details under POPIA.</span>
                                </label>

                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="w-full bg-blue-600 text-white font-tech uppercase tracking-widest py-4 hover:bg-blue-700 disabled:opacity-50 transition-colors clip-diagonal"
                                >
                                    {submitting ? 'Submitting...' : 'Submit Inquiry'}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Companies;
