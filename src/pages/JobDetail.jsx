import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, MapPin, DollarSign, CheckCircle, Calendar } from 'lucide-react';
import { getJobById, submitJobApplication } from '../services/api';

const JobDetail = () => {
    const { id } = useParams();
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showApplyForm, setShowApplyForm] = useState(false);
    const [form, setForm] = useState({
        fullName: '',
        email: '',
        phone: '',
        portfolioUrl: '',
        cvFileName: '',
        coverNote: '',
        popiaConsent: false,
    });
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [receipt, setReceipt] = useState(null);

    useEffect(() => {
        let active = true;
        getJobById(id).then((found) => {
            if (active) {
                setJob(found);
                setLoading(false);
            }
        });
        return () => {
            active = false;
        };
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSubmitting(true);
        try {
            const res = await submitJobApplication({
                jobId: job.id,
                jobTitle: job.title,
                ...form,
            });
            setReceipt(res);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Unable to submit application.');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen pt-32 flex items-center justify-center text-slate-400 font-tech text-xs uppercase tracking-widest">
                Loading role details...
            </div>
        );
    }

    if (!job) {
        return (
            <div className="min-h-screen pt-32 flex flex-col items-center justify-center text-center px-6">
                <title>Position Not Found — For The People</title>
                <h1 className="text-3xl text-white font-semibold mb-4">Job Not Found</h1>
                <p className="text-slate-400 mb-8">The position you are looking for does not exist or has been filled.</p>
                <Link to="/candidates" className="text-blue-500 hover:text-blue-400 flex items-center gap-2">
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back to Jobs
                </Link>
            </div>
        );
    }

    const mailtoHref = `mailto:careers@forthepeople.co.za?subject=${encodeURIComponent(
        `Application for ${job.title} (${job.id})`
    )}`;

    return (
        <div className="pt-32 min-h-screen pb-20">
            <title>{`${job.title} — For The People`}</title>
            <div className="max-w-4xl mx-auto px-6">
                <Link to="/candidates" className="inline-flex items-center gap-2 text-slate-500 hover:text-white transition-colors mb-8 text-sm font-tech uppercase tracking-widest">
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back to Candidates
                </Link>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-[#0F1218] border border-white/5 p-8 md:p-12 relative overflow-hidden"
                >
                    <div className="relative z-10 border-b border-white/5 pb-8 mb-8">
                        <div className="flex flex-wrap gap-2 mb-4">
                            <span className="text-[10px] font-tech text-blue-500 uppercase tracking-widest border border-blue-500/20 px-2 py-1 bg-blue-500/10">
                                {job.department}
                            </span>
                            <span className="text-[10px] font-tech text-slate-500 uppercase tracking-widest border border-white/10 px-2 py-1">
                                {job.type}
                            </span>
                            {job.experienceLevel && (
                                <span className="text-[10px] font-tech text-slate-400 uppercase tracking-widest border border-white/10 px-2 py-1">
                                    {job.experienceLevel}
                                </span>
                            )}
                        </div>
                        <h1 className="text-3xl md:text-5xl font-semibold text-white tracking-tight mb-6">
                            {job.title}
                        </h1>
                        <div className="flex flex-wrap gap-6 text-slate-400 text-sm">
                            <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-blue-500" aria-hidden="true" />
                                {job.location}
                            </div>
                            <div className="flex items-center gap-2">
                                <DollarSign className="w-4 h-4 text-blue-500" aria-hidden="true" />
                                {job.salary}
                            </div>
                            {job.closingDate && (
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-blue-500" aria-hidden="true" />
                                    Closes {job.closingDate}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="relative z-10 space-y-8 text-slate-300 leading-relaxed">
                        <div>
                            <h2 className="text-white font-semibold uppercase tracking-wider mb-4 text-sm font-tech">Role Overview</h2>
                            <p>{job.description}</p>
                        </div>

                        <div>
                            <h2 className="text-white font-semibold uppercase tracking-wider mb-4 text-sm font-tech">Key Requirements</h2>
                            <ul className="space-y-3">
                                {job.requirements.map((req, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <CheckCircle className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" aria-hidden="true" />
                                        <span>{req}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className="relative z-10 mt-12 pt-8 border-t border-white/5">
                        <div className="flex flex-wrap items-center gap-4">
                            <button
                                type="button"
                                onClick={() => setShowApplyForm((v) => !v)}
                                className="bg-blue-600 text-white font-tech uppercase tracking-widest px-8 py-4 hover:bg-blue-700 transition-colors clip-diagonal text-sm"
                            >
                                {showApplyForm ? 'Hide Application Form' : 'Apply Online'}
                            </button>
                            <a
                                href={mailtoHref}
                                className="border border-white/15 text-slate-300 hover:text-white hover:border-white/40 font-tech uppercase tracking-widest px-6 py-4 transition-colors text-xs"
                            >
                                Apply via Email
                            </a>
                        </div>
                        <p className="mt-4 text-xs text-slate-500">
                            Please attach your CV and cover letter.
                        </p>

                        {showApplyForm && (
                            <div className="mt-8 p-6 bg-[#020408] border border-white/10">
                                {receipt ? (
                                    <div role="status" aria-live="polite" className="text-center py-6">
                                        <p className="text-blue-400 font-tech text-xs uppercase tracking-widest mb-2">
                                            Application Reference: {receipt.referenceId}
                                        </p>
                                        <p className="text-white text-lg font-semibold mb-2">Application Submitted</p>
                                        <p className="text-slate-400 text-sm">
                                            Our recruitment consultants have logged your application for {job.title}.
                                        </p>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                                        <h3 className="text-white font-tech text-xs uppercase tracking-widest">
                                            Submit Application — {job.title}
                                        </h3>
                                        {error && (
                                            <div role="alert" className="p-3 bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
                                                {error}
                                            </div>
                                        )}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <label htmlFor="app-name" className="block text-xs font-tech text-slate-500 uppercase mb-1">Full Name</label>
                                                <input
                                                    id="app-name"
                                                    type="text"
                                                    required
                                                    value={form.fullName}
                                                    onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
                                                    className="w-full bg-[#0F1218] border border-white/10 p-3 text-sm text-white outline-none focus:border-blue-500"
                                                />
                                            </div>
                                            <div>
                                                <label htmlFor="app-email" className="block text-xs font-tech text-slate-500 uppercase mb-1">Email Address</label>
                                                <input
                                                    id="app-email"
                                                    type="email"
                                                    required
                                                    value={form.email}
                                                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                                                    className="w-full bg-[#0F1218] border border-white/10 p-3 text-sm text-white outline-none focus:border-blue-500"
                                                />
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <label htmlFor="app-phone" className="block text-xs font-tech text-slate-500 uppercase mb-1">Phone</label>
                                                <input
                                                    id="app-phone"
                                                    type="tel"
                                                    value={form.phone}
                                                    onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                                                    className="w-full bg-[#0F1218] border border-white/10 p-3 text-sm text-white outline-none focus:border-blue-500"
                                                />
                                            </div>
                                            <div>
                                                <label htmlFor="app-cv" className="block text-xs font-tech text-slate-500 uppercase mb-1">CV / Resume (PDF/DOCX)</label>
                                                <input
                                                    id="app-cv"
                                                    type="file"
                                                    accept=".pdf,.doc,.docx"
                                                    onChange={(e) =>
                                                        setForm((p) => ({
                                                            ...p,
                                                            cvFileName: e.target.files?.[0]?.name || '',
                                                        }))
                                                    }
                                                    className="w-full bg-[#0F1218] border border-white/10 p-2.5 text-xs text-slate-300"
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <label htmlFor="app-note" className="block text-xs font-tech text-slate-500 uppercase mb-1">Cover Note</label>
                                            <textarea
                                                id="app-note"
                                                rows="3"
                                                value={form.coverNote}
                                                onChange={(e) => setForm((p) => ({ ...p, coverNote: e.target.value }))}
                                                className="w-full bg-[#0F1218] border border-white/10 p-3 text-sm text-white outline-none focus:border-blue-500"
                                            />
                                        </div>
                                        <label className="flex items-start gap-2 text-xs text-slate-400 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={form.popiaConsent}
                                                onChange={(e) => setForm((p) => ({ ...p, popiaConsent: e.target.checked }))}
                                                className="mt-1"
                                            />
                                            <span>I consent to For The People processing my application in accordance with POPIA.</span>
                                        </label>
                                        <button
                                            type="submit"
                                            disabled={submitting}
                                            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-tech uppercase tracking-widest px-6 py-3 text-xs"
                                        >
                                            {submitting ? 'Submitting...' : 'Submit Application'}
                                        </button>
                                    </form>
                                )}
                            </div>
                        )}
                    </div>

                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/5 rounded-full blur-3xl pointer-events-none"></div>
                </motion.div>
            </div>
        </div>
    );
};

export default JobDetail;
