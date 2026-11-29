import { useEffect, useRef } from 'react';
import { MotionConfig, motion, useReducedMotion } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import { About, Contact, Footer, Hero, Journey, Projects, Skills } from './components/Sections.jsx';
import { LanguageProvider } from './i18n/LanguageContext.jsx';

function FogBackground() {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current) return undefined;

    let disposed = false;
    let effect;

    const initialize = async () => {
      try {
        const [vantaModule, threeModule] = await Promise.all([
          import('vanta/dist/vanta.fog.min'),
          import('three'),
        ]);

        if (disposed || !containerRef.current) return;

        effect = vantaModule.default({
          el: containerRef.current,
          THREE: threeModule,
          highlightColor: 0xcfbba6,
          midtoneColor: 0x33130f,
          lowlightColor: 0xff5f00,
          baseColor: 0xc0c0c0,
          blurFactor: 0.67,
          speed: 4.9,
          zoom: 1.1,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200,
          minWidth: 200,
          scale: 1,
          scaleMobile: 0.8,
        });
      } catch (error) {
        if (!disposed) {
          console.error('Unable to initialize the Vanta FOG page background.', error);
        }
      }
    };

    initialize();

    return () => {
      disposed = true;
      effect?.destroy();
    };
  }, [prefersReducedMotion]);

  return <div className="site-vanta-background" ref={containerRef} aria-hidden="true" />;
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
              <Hero />
              <motion.div className="page-divider" initial={{ scaleX: 0 }} whileInView="visible" variants={{ visible: { scaleX: 1 } }} viewport={{ once: true }} transition={{ duration: 0.8 }} />
              <About />
              <Skills />
              <Projects />
              <Journey />
              <Contact />
            </main>
            <Footer />
          </div>
        </div>
      </MotionConfig>
    </LanguageProvider>
  );
}
