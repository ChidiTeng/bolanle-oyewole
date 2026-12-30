import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { About } from './components/About';
import { Speaking } from './components/Speaking';
import { Writing } from './components/Writing';
import { Shorts } from './components/Shorts';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ServiceDialog } from './components/ServiceDialog';
import { FORMS } from './data/content';
import { useScrollReveal } from './hooks/useScrollReveal';

function getFormFromHash() {
  const key = window.location.hash.slice(1);
  return FORMS[key] ? key : null;
}

export function App() {
  const [activeForm, setActiveForm] = useState(() => getFormFromHash());
  useScrollReveal();

  const openForm = useCallback((formKey) => {
    if (!FORMS[formKey]) return;
    setActiveForm(formKey);
    try {
      window.history.pushState(null, '', `#${formKey}`);
    } catch {
      // ignore history errors in restricted contexts
    }
  }, []);

  const closeForm = useCallback(() => {
    setActiveForm(null);
    if (FORMS[window.location.hash.slice(1)]) {
      try {
        window.history.replaceState(null, '', '#services');
      } catch {
        // ignore history errors in restricted contexts
      }
    }
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      setActiveForm(getFormFromHash());
    };
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, []);

  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Services onOpenForm={openForm} />
        <About />
        <Speaking onOpenForm={openForm} />
        <Writing />
        <Shorts />
        <Contact />
      </main>
      <Footer />
      <ServiceDialog activeForm={activeForm} onClose={closeForm} />
    </>
  );
}

export default App;
