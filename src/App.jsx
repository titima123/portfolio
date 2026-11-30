import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { MotionConfig, useReducedMotion } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import { LanguageProvider } from './i18n/LanguageContext.jsx';

const Hero = lazy(() => import('./components/Sections.jsx').then((module) => ({ default: module.Hero })));
const About = lazy(() => import('./components/Sections.jsx').then((module) => ({ default: module.About })));
const Skills = lazy(() => import('./components/Sections.jsx').then((module) => ({ default: module.Skills })));
const Projects = lazy(() => import('./components/Sections.jsx').then((module) => ({ default: module.Projects })));
const Journey = lazy(() => import('./components/Sections.jsx').then((module) => ({ default: module.Journey })));
const Contact = lazy(() => import('./components/Sections.jsx').then((module) => ({ default: module.Contact })));
const Footer = lazy(() => import('./components/Sections.jsx').then((module) => ({ default: module.Footer })));

function FogBackground() {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 768px)');
    const updateEnabled = () => setEnabled(!mediaQuery.matches && !prefersReducedMotion);
    updateEnabled();
    mediaQuery.addEventListener('change', updateEnabled);
    return () => mediaQuery.removeEventListener('change', updateEnabled);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled || !containerRef.current) return undefined;

    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d', { alpha: true });
    if (!context) return undefined;
    containerRef.current.appendChild(canvas);

    let width = 0;
    let height = 0;
    let frameId = 0;
    let lastFrame = 0;
    let heroVisible = true;
    let disposed = false;
    const particles = Array.from({ length: 18 }, (_, index) => ({
      x: (index * 137.5) % 1,
      y: (index * 83.7) % 1,
      radius: 180 + (index % 5) * 45,
      vx: (index % 2 ? 1 : -1) * (0.00004 + (index % 4) * 0.00001),
      vy: (0.000018 + (index % 3) * 0.000012),
    }));

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.floor(width * pixelRatio);
      canvas.height = Math.floor(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const draw = (time) => {
      if (disposed || document.hidden || !heroVisible) {
        frameId = 0;
        return;
      }
      if (time - lastFrame < 1000 / 30) {
        frameId = window.requestAnimationFrame(draw);
        return;
      }
      lastFrame = time;
      context.clearRect(0, 0, width, height);
      context.fillStyle = '#F4F5F7';
      context.fillRect(0, 0, width, height);

      particles.forEach((particle, index) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        if (particle.x > 1.2) particle.x = -0.2;
        if (particle.x < -0.2) particle.x = 1.2;
        if (particle.y > 1.2) particle.y = -0.2;

        const x = particle.x * width;
        const y = particle.y * height;
        const gradient = context.createRadialGradient(x, y, 0, x, y, particle.radius);
        gradient.addColorStop(0, index % 3 === 0 ? 'rgba(207,187,166,.18)' : 'rgba(141,157,182,.12)');
        gradient.addColorStop(1, 'rgba(244,245,247,0)');
        context.fillStyle = gradient;
        context.beginPath();
        context.arc(x, y, particle.radius, 0, Math.PI * 2);
        context.fill();
      });
      frameId = window.requestAnimationFrame(draw);
    };

    const start = () => {
      if (!frameId && !document.hidden && heroVisible) frameId = window.requestAnimationFrame(draw);
    };
    const stop = () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      frameId = 0;
    };
    const visibilityHandler = () => {
      stop();
      if (!document.hidden) start();
    };
    const heroObserver = new IntersectionObserver(([entry]) => {
      heroVisible = entry.isIntersecting;
      stop();
      if (heroVisible) start();
    });
    const hero = document.querySelector('#home');
    if (hero) heroObserver.observe(hero);

    resize();
    start();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', visibilityHandler);

    return () => {
      disposed = true;
      stop();
      heroObserver.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', visibilityHandler);
      canvas.remove();
    };
  }, [enabled]);

  return enabled ? <div className="site-vanta-background" ref={containerRef} aria-hidden="true" /> : null;
}

export default function App() {
  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <div className="site-shell">
          <FogBackground />
          <div className="ambient ambient-one" />
          <div className="ambient ambient-two" />
          <div className="site-content">
            <Navbar />
            <main>
              <Suspense fallback={null}><Hero /></Suspense>
              <div className="page-divider" />
              <Suspense fallback={null}>
                <About />
                <Skills />
                <Projects />
                <Journey />
                <Contact />
              </Suspense>
            </main>
            <Suspense fallback={null}><Footer /></Suspense>
          </div>
        </div>
      </MotionConfig>
    </LanguageProvider>
  );
}
