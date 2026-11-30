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

  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current) return undefined;

    let disposed = false;
    let effect;
    let visible = true;
    let initialized = false;
    let observer;

    const destroy = () => {
      if (!effect) return;
      effect.destroy();
      effect = undefined;
      initialized = false;
    };

    const initialize = async () => {
      if (disposed || initialized || document.hidden || !visible || !containerRef.current) return;
      initialized = true;
      try {
        const [vantaModule, threeModule] = await Promise.all([
          import('vanta/dist/vanta.fog.min'),
          import('three'),
        ]);

        if (disposed || document.hidden || !visible || !containerRef.current) return;

        const isMobile = window.matchMedia('(max-width: 768px)').matches;
        effect = vantaModule.default({
          el: containerRef.current,
          THREE: threeModule,
          highlightColor: 0xcfbba6,
          midtoneColor: 0x33130f,
          lowlightColor: 0xff5f00,
          baseColor: 0xc0c0c0,
          blurFactor: 0.67,
          speed: isMobile ? 2.8 : 4.9,
          zoom: 1.1,
          mouseControls: !isMobile,
          touchControls: !isMobile,
          gyroControls: false,
          minHeight: 200,
          minWidth: 200,
          scale: 1,
          scaleMobile: 0.8,
        });
      } catch (error) {
        initialized = false;
        if (!disposed) {
          console.error('Unable to initialize the Vanta FOG page background.', error);
        }
      }
    };

    const start = () => {
      if (!initialized) initialize();
    };
    const stop = () => destroy();
    const visibilityHandler = () => {
      if (document.hidden) stop();
      else if (visible) start();
    };

    observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    }, { rootMargin: '100px 0px' });

    const hero = document.querySelector('#home');
    if (hero) observer.observe(hero);

    start();
    document.addEventListener('visibilitychange', visibilityHandler);

    return () => {
      disposed = true;
      stop();
      observer?.disconnect();
      document.removeEventListener('visibilitychange', visibilityHandler);
    };
  }, [prefersReducedMotion]);

  return <div className="site-vanta-background" ref={containerRef} aria-hidden="true" />;
}

function BackgroundLayer() {
  const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width: 768px)').matches);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 768px)');
    const updateViewport = () => setIsMobile(mediaQuery.matches);
    mediaQuery.addEventListener('change', updateViewport);
    return () => mediaQuery.removeEventListener('change', updateViewport);
  }, []);

  return isMobile
    ? <div className="mobile-fog-background" aria-hidden="true" />
    : <FogBackground />;
}

export default function App() {
  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <div className="site-shell">
          <BackgroundLayer />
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
