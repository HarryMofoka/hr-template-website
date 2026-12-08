import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import { submitPartnerInquiry } from '../services/api';

const INITIAL_FORM = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    message: '',
    popiaConsent: false,
};

const Partner = () => {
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
            const res = await submitPartnerInquiry(form);
            setReceipt(res);
            setForm(INITIAL_FORM);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Unable to send message.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="pt-20">
            <title>Become a Partner — For The People</title>
            <section className="relative h-[50vh] flex items-center justify-center overflow-hidden bg-slate-950">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=2000&q=80"
                        alt="Business partnership handshake"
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
                        Become a <span className="text-blue-500">Partner</span>
                    </motion.h1>
                </div>
            </section>

            <section className="py-24 max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    <div>
                        <h2 className="text-3xl text-white font-semibold uppercase mb-8">Get in Touch</h2>
                        <p className="text-slate-400 mb-12 leading-relaxed">
                            Ready to transform your workforce? Contact our team of specialists to discuss your requirements.
                            We operate with strict confidentiality and efficiency.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-start gap-6">
                                <Mail className="text-blue-500 w-6 h-6 mt-1" aria-hidden="true" />
                                <div>
                                    <h3 className="text-white font-semibold uppercase mb-1">Email Us</h3>
                                    <a href="mailto:contact@forthepeople.co.za" className="text-slate-400 hover:text-blue-400">
                                        contact@forthepeople.co.za
                                    </a>
                                </div>
                            </div>
                            <div className="flex items-start gap-6">
                                <Phone className="text-blue-500 w-6 h-6 mt-1" aria-hidden="true" />
                                <div>
                                    <h3 className="text-white font-semibold uppercase mb-1">Call Us</h3>
                                    <a href="tel:+27101234567" className="text-slate-400 hover:text-blue-400">
                                        +27 10 123 4567
                                    </a>
                                </div>
                            </div>
                            <div className="flex items-start gap-6">
                                <MapPin className="text-blue-500 w-6 h-6 mt-1" aria-hidden="true" />
                                <div>
                                    <h3 className="text-white font-semibold uppercase mb-1">Headquarters</h3>
                                    <p className="text-slate-400">
                                        123 Rivonia Road, <br />
                                        Sandton, Johannesburg, 2196
                                    </p>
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
                                <h3 className="text-2xl text-white font-semibold uppercase">Message Sent</h3>
                                <p className="text-slate-400 text-sm">
                                    Our partnership desk has logged your message and will respond shortly.
                                </p>
                                <button
                                    type="button"
                                    onClick={() => setReceipt(null)}
                                    className="px-6 py-2 border border-white/20 text-xs font-tech uppercase tracking-widest text-white hover:border-blue-500"
                                >
                                    Send Another Message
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
                                        <label htmlFor="partner-first" className="block text-xs font-tech text-slate-500 uppercase tracking-widest mb-2">First Name</label>
                                        <input id="partner-first" name="firstName" type="text" required value={form.firstName} onChange={handleChange} className="w-full bg-[#020408] border border-white/10 p-3 text-white focus:border-blue-500 focus:outline-none transition-colors" />
                                    </div>
                                    <div>
                                        <label htmlFor="partner-last" className="block text-xs font-tech text-slate-500 uppercase tracking-widest mb-2">Last Name</label>
                                        <input id="partner-last" name="lastName" type="text" required value={form.lastName} onChange={handleChange} className="w-full bg-[#020408] border border-white/10 p-3 text-white focus:border-blue-500 focus:outline-none transition-colors" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div>
                                        <label htmlFor="partner-email" className="block text-xs font-tech text-slate-500 uppercase tracking-widest mb-2">Work Email</label>
                                        <input id="partner-email" name="email" type="email" required value={form.email} onChange={handleChange} className="w-full bg-[#020408] border border-white/10 p-3 text-white focus:border-blue-500 focus:outline-none transition-colors" />
                                    </div>
                                    <div>
                                        <label htmlFor="partner-phone" className="block text-xs font-tech text-slate-500 uppercase tracking-widest mb-2">Phone (Optional)</label>
                                        <input id="partner-phone" name="phone" type="tel" value={form.phone} onChange={handleChange} className="w-full bg-[#020408] border border-white/10 p-3 text-white focus:border-blue-500 focus:outline-none transition-colors" />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="partner-company" className="block text-xs font-tech text-slate-500 uppercase tracking-widest mb-2">Company Name</label>
                                    <input id="partner-company" name="company" type="text" required value={form.company} onChange={handleChange} className="w-full bg-[#020408] border border-white/10 p-3 text-white focus:border-blue-500 focus:outline-none transition-colors" />
                                </div>

                                <div>
                                    <label htmlFor="partner-message" className="block text-xs font-tech text-slate-500 uppercase tracking-widest mb-2">Message</label>
                                    <textarea id="partner-message" name="message" rows="4" required value={form.message} onChange={handleChange} className="w-full bg-[#020408] border border-white/10 p-3 text-white focus:border-blue-500 focus:outline-none transition-colors"></textarea>
                                </div>

                                <label className="flex items-start gap-2 text-xs text-slate-400 cursor-pointer">
                                    <input type="checkbox" name="popiaConsent" checked={form.popiaConsent} onChange={handleChange} className="mt-1" />
                                    <span>I consent to For The People processing my inquiry in accordance with POPIA.</span>
                                </label>

                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="w-full bg-blue-600 text-white font-tech uppercase tracking-widest py-4 hover:bg-blue-700 disabled:opacity-50 transition-colors clip-diagonal"
                                >
                                    {submitting ? 'Sending...' : 'Send Message'}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Partner;
