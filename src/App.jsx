import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import LoadingScreen from './components/LoadingScreen';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';
import AnimatedBackground from './components/AnimatedBackground';
import ErrorBoundary from './components/ErrorBoundary';
import { useTheme } from './hooks/useTheme';
import { useSound } from './hooks/useSound';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Skills = lazy(() => import('./pages/Skills'));
const Projects = lazy(() => import('./pages/Projects'));
const GitHub = lazy(() => import('./pages/GitHub'));
const Education = lazy(() => import('./pages/Education'));
const Contact = lazy(() => import('./pages/Contact'));

function PageFallback() {
  return (
    <div className="container-lns flex min-h-[70vh] items-center justify-center">
      <div className="glass-card flex items-center gap-3 px-6 py-4 font-mono-lns text-xs tracking-widest text-[var(--purple-accent)]">
        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[var(--purple-neon)]" />
        LOADING VIEW...
      </div>
    </div>
  );
}

function AppShell() {
  const location = useLocation();
  const { toggleTheme } = useTheme();
  const { play, toggleSound } = useSound();
  const [loading, setLoading] = useState(true);
  const finishLoading = useCallback(() => setLoading(false), []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  const handleTheme = () => {
    play('theme');
    toggleTheme();
  };

  const soundProps = { onSound: play };

  return (
    <div className="page-shell">
      <AnimatePresence>{loading && <LoadingScreen onComplete={finishLoading} />}</AnimatePresence>

      <ScrollProgress />
      <CustomCursor />
      <AnimatedBackground with3D={location.pathname === '/'} />

      <Navbar
        onNavigate={(type) => play(type === 'nav' ? 'nav' : 'click')}
        onToggleTheme={handleTheme}
        onToggleSound={toggleSound}
      />

      <main id="main-content">
        <ErrorBoundary>
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              <Suspense fallback={<PageFallback />}>
                <Routes location={location}>
                  <Route path="/" element={<Home {...soundProps} />} />
                  <Route path="/about" element={<About {...soundProps} />} />
                  <Route path="/skills" element={<Skills {...soundProps} />} />
                  <Route path="/projects" element={<Projects {...soundProps} />} />
                  <Route path="/github" element={<GitHub {...soundProps} />} />
                  <Route path="/education" element={<Education {...soundProps} />} />
                  <Route path="/contact" element={<Contact {...soundProps} />} />
                  <Route path="*" element={<Home {...soundProps} />} />
                </Routes>
              </Suspense>
            </motion.div>
          </AnimatePresence>
        </ErrorBoundary>
      </main>

      <Footer onClick={() => play('click')} />
      <BackToTop onClick={() => play('click')} />
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <AppShell />
    </HashRouter>
  );
}
