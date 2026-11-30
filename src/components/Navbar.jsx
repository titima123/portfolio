import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { portfolio } from '../data/portfolio.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const isMobile = window.matchMedia('(max-width: 768px)').matches;
  const { language, setLanguage, t } = useLanguage();

  const closeMenu = () => setMenuOpen(false);
  const navigation = [
    { label: t('navAbout'), href: '#about' },
    { label: t('navSkills'), href: '#skills' },
    { label: t('navProjects'), href: '#projects' },
    { label: t('navJourney'), href: '#journey' },
    { label: t('navContact'), href: '#contact' },
  ];

  return (
    <header className="nav-shell">
      <nav className="nav-bar mx-auto flex items-center justify-between" aria-label={t('mainNavigation')}>
        <a className="brand" href="#home" onClick={closeMenu} aria-label={`${portfolio.name}, ${t('home')}`}>
           <span className="brand-name">Fatima Ezzahra<span>{t('portfolio')}</span></span>
        </a>

        <div className="nav-links hidden items-center md:flex">
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </div>

        <div className="nav-tools">
          <div className="language-switcher" role="group" aria-label={t('language')}>
            {['fr', 'en'].map((option) => (
              <button
                key={option}
                type="button"
                lang={option}
                aria-pressed={language === option}
                onClick={() => setLanguage(option)}
              >
                {option.toUpperCase()}
              </button>
            ))}
          </div>
          <a className="nav-contact hidden items-center gap-2 sm:inline-flex" href="#contact">
            {t('letsTalk')} <ArrowUpRight size={15} />
          </a>
        </div>

        <button
          className="menu-toggle md:hidden"
          type="button"
          aria-label={menuOpen ? t('closeMenu') : t('openMenu')}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu md:hidden"
            initial={isMobile ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={isMobile ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={isMobile ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
          >
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>
            ))}
            <a className="mobile-menu-cta" href="#contact" onClick={closeMenu}>{t('letsTalk')} <ArrowUpRight size={16} /></a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
