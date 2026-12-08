import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
    return (
        <main className="min-h-screen pt-32 pb-20 flex flex-col items-center justify-center text-center px-6">
            <title>404 Not Found — For The People</title>
            <span className="font-tech text-xs text-blue-500 uppercase tracking-[0.3em] mb-4">Error 404</span>
            <h1 className="text-4xl md:text-6xl font-semibold text-white uppercase tracking-tight mb-4">
                Page Not Found
            </h1>
            <p className="text-slate-400 max-w-md mb-10 text-sm">
                The page you requested does not exist. Explore our homepage or browse active roles.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
                <Link
                    to="/"
                    className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-tech text-xs uppercase tracking-widest clip-diagonal"
                >
                    Back Home
                </Link>
                <Link
                    to="/candidates"
                    className="px-8 py-3 border border-white/20 hover:bg-white/5 text-white font-tech text-xs uppercase tracking-widest clip-diagonal"
                >
                    View Open Roles
                </Link>
            </div>
        </main>
    );
};

export default NotFound;
