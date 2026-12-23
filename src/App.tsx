import { Suspense, lazy, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import Navbar from './Navbar';
import Footer from './Footer';
import Home from './pages/Home';

const Projects = lazy(() => import('./pages/Projects'));
const Publications = lazy(() => import('./pages/Publications'));
const Education = lazy(() => import('./pages/Education'));
const DigitalLab = lazy(() => import('./pages/DigitalLab'));
const Blog = lazy(() => import('./pages/Blog'));
const CV = lazy(() => import('./pages/CV'));
const Contact = lazy(() => import('./pages/Contact'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PageFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-1 items-center justify-center py-24 text-sm font-medium text-[#4f6d75]"
    >
      Loading…
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <ScrollToTop />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-[#09323c] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#faf7f0] focus:shadow-lg"
        >
          Skip to main content
        </a>
        <div className="relative flex min-h-dvh flex-col">
          <Navbar />
          <div id="main-content" className="flex flex-1 flex-col">
            <Suspense fallback={<PageFallback />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/digital-lab" element={<DigitalLab />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/publications" element={<Publications />} />
                <Route path="/education" element={<Education />} />
                <Route path="/cv" element={<CV />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </div>
          <Footer />
        </div>
      </Router>
    </MotionConfig>
  );
}
