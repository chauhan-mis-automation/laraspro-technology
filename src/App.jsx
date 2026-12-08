import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import Preloader from './components/Preloader.jsx';
import Marquee from './components/Marquee.jsx';
import IntegrationHub from './components/IntegrationHub.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Solutions from './components/Solutions.jsx';
import SmartReporting from './components/SmartReporting.jsx';
import Industries from './components/Industries.jsx';
import WhyUs from './components/WhyUs.jsx';
import VisionMission from './components/VisionMission.jsx';
import Approach from './components/Approach.jsx';
import Promise from './components/Promise.jsx';
import BookDemo from './components/BookDemo.jsx';
import Footer from './components/Footer.jsx';
import FloatingButtons from './components/FloatingButtons.jsx';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1400);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <AnimatePresence>{loading && <Preloader key="pl" />}</AnimatePresence>
      <motion.div className="progress-bar" style={{ scaleX }} />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Solutions />
        <IntegrationHub />
        <SmartReporting />
        <Industries />
        <WhyUs />
        <VisionMission />
        <Approach />
        <Promise />
        <BookDemo />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}
