import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Expertise from './pages/Expertise';
import Sectors from './pages/Sectors';
import Network from './pages/Network';
import Partner from './pages/Partner';
import Imprint from './pages/Imprint';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Candidates from './pages/Candidates';
import Companies from './pages/Companies';
import Insights from './pages/Insights';
import JobDetail from './pages/JobDetail';
import NotFound from './pages/NotFound';
import ScrollToTop from './components/utils/ScrollToTop';
import ErrorBoundary from './components/utils/ErrorBoundary';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <ErrorBoundary>
          <ScrollToTop />
          <div className="noise-overlay" aria-hidden="true"></div>

          <Navbar />

          <Routes>
            <Route path="/" element={<Home />} />

            {/* Main Nav Routes */}
            <Route path="/expertise" element={<Expertise />} />
            <Route path="/sectors" element={<Sectors />} />
            <Route path="/network" element={<Network />} />
            <Route path="/partner" element={<Partner />} />

            {/* Dedicated Footer Nav Routes */}
            <Route path="/candidates" element={<Candidates />} />
            <Route path="/companies" element={<Companies />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/jobs/:id" element={<JobDetail />} />

            {/* Legal Routes */}
            <Route path="/imprint" element={<Imprint />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />

            {/* Fallback 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>

          <Footer />
        </ErrorBoundary>
      </Router>
    </MotionConfig>
  );
}

export default App;
