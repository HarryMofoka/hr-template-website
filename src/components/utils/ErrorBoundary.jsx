import React from 'react';
import { Link } from 'react-router-dom';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    render() {
        if (this.state.hasError) {
            return (
                <main className="min-h-screen flex flex-col items-center justify-center bg-[#020408] text-white p-6 text-center">
                    <span className="font-tech text-xs text-blue-500 uppercase tracking-widest mb-4">System Recovery</span>
                    <h1 className="text-3xl md:text-5xl font-semibold uppercase mb-4">Something went wrong</h1>
                    <p className="text-slate-400 max-w-md mb-8 text-sm">
                        An unexpected error occurred while rendering this page.
                    </p>
                    <Link
                        to="/"
                        onClick={() => this.setState({ hasError: false })}
                        className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-tech uppercase tracking-widest clip-diagonal"
                    >
                        Return Home
                    </Link>
                </main>
            );
        }
        return this.props.children;
    }
}

export default ErrorBoundary;
