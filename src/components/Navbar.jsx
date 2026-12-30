import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';
import { navigation } from '../data/navigation';
import { personalInfo } from '../data/personalInfo';
import ThemeToggle from './ThemeToggle';
import SoundToggle from './SoundToggle';

export default function Navbar({ onNavigate, onToggleTheme, onToggleSound }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = () => {
    onNavigate?.('nav');
    setOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Main navigation"
        className={`glass-nav mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-5 ${
          scrolled ? 'shadow-[0_12px_40px_rgba(0,0,0,0.28)]' : ''
        }`}
      >
        <NavLink
          to="/"
          onClick={handleNav}
          className="group flex items-center gap-2.5 rounded-xl px-1 py-1"
          aria-label={`${personalInfo.brandName} — Home`}
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl border border-[var(--border-purple)] bg-gradient-to-br from-[#8B5CF6]/30 to-[#A855F7]/10 font-display text-sm font-bold tracking-wider text-[var(--purple-accent)] shadow-[0_0_18px_rgba(139,92,246,0.3)]">
            {personalInfo.brandName}
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-[0.12em] text-[var(--text-primary)] sm:block">
            {personalInfo.fullName}
          </span>
        </NavLink>

        {/* Desktop links */}
        <ul className="hidden items-center gap-0.5 lg:flex">
          {navigation.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === '/'}
                onClick={handleNav}
                className={({ isActive }) =>
                  `relative block rounded-xl px-3.5 py-2 text-[13px] font-medium transition-colors ${
                    isActive
                      ? 'text-[var(--purple-accent)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 -z-10 rounded-xl border border-[var(--border-purple)] bg-[var(--purple-soft)]"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <SoundToggle onToggle={onToggleSound} />
          <ThemeToggle onToggle={onToggleTheme} />
          <button
            type="button"
            className="btn-icon lg:hidden"
            onClick={() => {
              onNavigate?.('click');
              setOpen((prev) => !prev);
            }}
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </nav>

      {/* Mobile / tablet menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="glass-nav mx-auto mt-2 max-w-6xl rounded-2xl p-3 lg:hidden"
          >
            <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
              {navigation.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    onClick={handleNav}
                    className={({ isActive }) =>
                      `flex min-h-[44px] items-center justify-center rounded-xl px-3 text-sm font-medium transition-colors ${
                        isActive
                          ? 'border border-[var(--border-purple)] bg-[var(--purple-soft)] text-[var(--purple-accent)]'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-glass-hover)] hover:text-[var(--text-primary)]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
