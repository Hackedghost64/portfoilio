import { useCallback, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';

import SplashOpener from './components/SplashOpener';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WorkSection from './components/WorkSection';
import StackSection from './components/StackSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import Toast from './components/Toast';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [activeProject, setActiveProject] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const toastTimer = useRef(null);

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
  }, []);

  const showToast = useCallback(message => {
    setToastMessage(message);
    if (toastTimer.current) {
      clearTimeout(toastTimer.current);
    }
    toastTimer.current = setTimeout(() => {
      setToastMessage('');
    }, 2200);
  }, []);

  const handleCopy = useCallback(
    async (text, successMessage) => {
      try {
        await navigator.clipboard.writeText(text);
        showToast(successMessage);
      } catch {
        showToast(text);
      }
    },
    [showToast]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="page-shell">
        {showSplash && <SplashOpener onComplete={handleSplashComplete} />}

        <Navbar />
        <main>
          <Hero />
          <WorkSection onInspectProject={setActiveProject} />
          <StackSection />
          <ContactSection onCopy={handleCopy} />
        </main>
        <Footer />

        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
          onCopy={handleCopy}
        />

        <Toast message={toastMessage} />
      </div>
    </MotionConfig>
  );
}
