import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Plus, X } from 'lucide-react';
import JobCard from '../components/jobs/JobCard';
import SectorsShowcase from '../components/sections/SectorsShowcase';
import { listJobs, createJob } from '../services/api';

const Candidates = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showPostForm, setShowPostForm] = useState(false);
    const [postError, setPostError] = useState('');
    const [newRole, setNewRole] = useState({
        title: '',
        location: 'Sandton, Johannesburg',
        department: 'Engineering',
        type: 'Full-time',
        salary: '',
        description: '',
    });

    const query = searchParams.get('q') || '';
    const department = searchParams.get('department') || 'All';
    const location = searchParams.get('location') || 'All';
    const type = searchParams.get('type') || 'All';

    useEffect(() => {
        let active = true;
        listJobs().then((data) => {
            if (active) {
                setJobs(data);
                setLoading(false);
            }
        });
        return () => {
            active = false;
        };
    }, []);

    const updateParam = (key, value) => {
        const next = new URLSearchParams(searchParams);
        if (!value || value === 'All') {
            next.delete(key);
        } else {
            next.set(key, value);
        }
        setSearchParams(next, { replace: true });
    };

    const departments = useMemo(
        () => ['All', ...Array.from(new Set(jobs.map((j) => j.department)))],
        [jobs]
    );
    const locations = useMemo(
        () => ['All', ...Array.from(new Set(jobs.map((j) => j.location)))],
        [jobs]
    );
    const types = useMemo(
        () => ['All', ...Array.from(new Set(jobs.map((j) => j.type)))],
        [jobs]
    );

    const filteredJobs = useMemo(() => {
        const q = query.trim().toLowerCase();
        return jobs.filter((job) => {
            const matchesDept = department === 'All' || job.department === department;
            const matchesLoc = location === 'All' || job.location === location;
            const matchesType = type === 'All' || job.type === type;
            const matchesQuery =
                !q ||
                job.title.toLowerCase().includes(q) ||
                job.description.toLowerCase().includes(q) ||
                job.department.toLowerCase().includes(q) ||
                job.location.toLowerCase().includes(q);
            return matchesDept && matchesLoc && matchesType && matchesQuery;
        });
    }, [jobs, query, department, location, type]);

    const handlePostRole = async (e) => {
        e.preventDefault();
        setPostError('');
        try {
            const created = await createJob(newRole);
            setJobs((prev) => [created, ...prev]);
            setNewRole({
                title: '',
                location: 'Sandton, Johannesburg',
                department: 'Engineering',
                type: 'Full-time',
                salary: '',
                description: '',
            });
            setShowPostForm(false);
        } catch (err) {
            setPostError(err instanceof Error ? err.message : 'Unable to publish role.');
        }
    };

    return (
        <div className="pt-20">
            <title>Open Positions — For The People</title>
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-slate-950">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=2000&q=80"
                        alt="Candidates collaborating"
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
                        For <span className="text-blue-500">Candidates</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-slate-400 text-lg max-w-2xl mx-auto"
                    >
                        Find your place in the industries of tomorrow.
                    </motion.p>
                </div>
            </section>

            <SectorsShowcase compact bordered />

            {/* Dynamic Job Board Section */}
            <section className="py-24 max-w-7xl mx-auto px-6" id="open-positions">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                    <div>
                        <span className="font-tech text-xs text-blue-500 tracking-[0.3em] uppercase mb-3 block">Current Opportunities</span>
                        <h2 className="text-4xl md:text-5xl font-semibold text-white tracking-tight uppercase">Open Positions</h2>
                    </div>
                    <button
                        type="button"
                        onClick={() => setShowPostForm((v) => !v)}
                        className="inline-flex items-center gap-2 border border-blue-500/40 bg-blue-500/10 hover:bg-blue-600 text-blue-300 hover:text-white px-5 py-2.5 text-xs font-tech uppercase tracking-widest transition-colors self-start"
                    >
                        {showPostForm ? <X className="w-4 h-4" aria-hidden="true" /> : <Plus className="w-4 h-4" aria-hidden="true" />}
                        {showPostForm ? 'Close Recruiter Form' : 'Recruiter: Post Role'}
                    </button>
                </div>

                {/* Recruiter Role Creation Drawer */}
                {showPostForm && (
                    <form
                        onSubmit={handlePostRole}
                        className="mb-10 p-6 bg-[#0F1218] border border-blue-500/30 space-y-4"
                    >
                        <h3 className="text-sm font-tech uppercase tracking-widest text-blue-400">
                            Publish New Position (Persisted Locally / API)
                        </h3>
                        {postError && (
                            <div role="alert" className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/30 p-3">
                                {postError}
                            </div>
                        )}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <input
                                type="text"
                                required
                                aria-label="Role title"
                                placeholder="Role Title (e.g. DevOps Engineer)"
                                value={newRole.title}
                                onChange={(e) => setNewRole((p) => ({ ...p, title: e.target.value }))}
                                className="bg-[#020408] border border-white/10 p-3 text-sm text-white outline-none focus:border-blue-500"
                            />
                            <input
                                type="text"
                                required
                                aria-label="Location"
                                placeholder="Location"
                                value={newRole.location}
                                onChange={(e) => setNewRole((p) => ({ ...p, location: e.target.value }))}
                                className="bg-[#020408] border border-white/10 p-3 text-sm text-white outline-none focus:border-blue-500"
                            />
                            <input
                                type="text"
                                aria-label="Salary range"
                                placeholder="Salary (e.g. R750k - R950k)"
                                value={newRole.salary}
                                onChange={(e) => setNewRole((p) => ({ ...p, salary: e.target.value }))}
                                className="bg-[#020408] border border-white/10 p-3 text-sm text-white outline-none focus:border-blue-500"
                            />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input
                                type="text"
                                required
                                aria-label="Department"
                                placeholder="Department"
                                value={newRole.department}
                                onChange={(e) => setNewRole((p) => ({ ...p, department: e.target.value }))}
                                className="bg-[#020408] border border-white/10 p-3 text-sm text-white outline-none focus:border-blue-500"
                            />
                            <select
                                aria-label="Employment type"
                                value={newRole.type}
                                onChange={(e) => setNewRole((p) => ({ ...p, type: e.target.value }))}
                                className="bg-[#020408] border border-white/10 p-3 text-sm text-white outline-none"
                            >
                                <option value="Full-time">Full-time</option>
                                <option value="Contract">Contract</option>
                                <option value="Hybrid">Hybrid</option>
                            </select>
                        </div>
                        <textarea
                            rows="3"
                            required
                            aria-label="Role overview"
                            placeholder="Role overview and responsibilities..."
                            value={newRole.description}
                            onChange={(e) => setNewRole((p) => ({ ...p, description: e.target.value }))}
                            className="w-full bg-[#020408] border border-white/10 p-3 text-sm text-white outline-none focus:border-blue-500"
                        />
                        <button
                            type="submit"
                            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 text-xs font-tech uppercase tracking-widest"
                        >
                            Publish Role
                        </button>
                    </form>
                )}

                {/* Search & Filter Controls (URL-Synced) */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10 p-4 bg-[#0F1218] border border-white/10">
                    <div className="relative">
                        <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
                        <input
                            type="search"
                            aria-label="Search open positions"
                            placeholder="Search title, skill, city..."
                            value={query}
                            onChange={(e) => updateParam('q', e.target.value)}
                            className="w-full bg-[#020408] border border-white/10 pl-9 pr-3 py-2.5 text-sm text-white outline-none focus:border-blue-500"
                        />
                    </div>
                    <select
                        aria-label="Filter by department"
                        value={department}
                        onChange={(e) => updateParam('department', e.target.value)}
                        className="bg-[#020408] border border-white/10 px-3 py-2.5 text-sm text-slate-200 outline-none focus:border-blue-500"
                    >
                        {departments.map((d) => (
                            <option key={d} value={d}>{d === 'All' ? 'All Departments' : d}</option>
                        ))}
                    </select>
                    <select
                        aria-label="Filter by location"
                        value={location}
                        onChange={(e) => updateParam('location', e.target.value)}
                        className="bg-[#020408] border border-white/10 px-3 py-2.5 text-sm text-slate-200 outline-none focus:border-blue-500"
                    >
                        {locations.map((loc) => (
                            <option key={loc} value={loc}>{loc === 'All' ? 'All Locations' : loc}</option>
                        ))}
                    </select>
                    <select
                        aria-label="Filter by employment type"
                        value={type}
                        onChange={(e) => updateParam('type', e.target.value)}
                        className="bg-[#020408] border border-white/10 px-3 py-2.5 text-sm text-slate-200 outline-none focus:border-blue-500"
                    >
                        {types.map((t) => (
                            <option key={t} value={t}>{t === 'All' ? 'All Types' : t}</option>
                        ))}
                    </select>
                </div>

                {loading ? (
                    <p className="text-center text-slate-400 py-12 font-tech text-xs uppercase tracking-widest">
                        Loading open positions...
                    </p>
                ) : filteredJobs.length === 0 ? (
                    <div className="text-center py-16 border border-white/10 bg-[#0F1218]">
                        <p className="text-slate-300 mb-4">No open roles match your current filters.</p>
                        <button
                            type="button"
                            onClick={() => setSearchParams({}, { replace: true })}
                            className="px-5 py-2 border border-blue-500/40 text-blue-400 hover:bg-blue-600 hover:text-white text-xs font-tech uppercase tracking-widest transition-colors"
                        >
                            Clear Filters
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6">
                        {filteredJobs.map((job, index) => (
                            <JobCard key={job.id} job={job} index={index} />
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
};

export default Candidates;
