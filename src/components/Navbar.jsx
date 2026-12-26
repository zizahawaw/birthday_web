import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Menu, X } from 'lucide-react';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/memories', label: 'Memories' },
  { to: '/wish', label: 'Make a Wish' },
  { to: '/letter', label: 'Letter' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 px-4 pt-4 sm:px-6">
      <nav className="glass-card mx-auto flex max-w-5xl items-center justify-between rounded-full px-5 py-3">
        <NavLink
          to="/"
          className="group flex items-center gap-2 text-[#795467] no-underline"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FCE4ED] text-[#C87596] transition-transform duration-300 group-hover:scale-110">
            <Heart className="h-4 w-4 fill-[#E8A6C1] text-[#C87596]" />
          </span>
          <span className="font-serif text-lg font-semibold tracking-tight text-[#795467]">
            Reta&apos;s Day
          </span>
          <Sparkles className="h-3.5 w-3.5 text-[#E8A6C1]" />
        </NavLink>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1.5 sm:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? 'bg-[#FCE4ED] text-[#C87596] shadow-xs'
                    : 'text-[#795467]/80 hover:bg-[#FCE4ED]/50 hover:text-[#C87596]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FCE4ED]/70 text-[#C87596] transition hover:bg-[#FCE4ED] sm:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="glass-card mx-auto mt-2 flex max-w-5xl flex-col gap-1 rounded-3xl p-3 sm:hidden"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-2xl px-4 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-[#FCE4ED] text-[#C87596]'
                      : 'text-[#795467] hover:bg-[#FCE4ED]/50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
