import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/Animations/CustomCursor';
import ClickSpark from './components/Animations/ClickSpark';
import AppLayout from './components/Layout/AppLayout';
import './index.css';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <CustomCursor />
      <ClickSpark sparkColor="var(--brand-color)" sparkSize={15} sparkRadius={30} sparkCount={10}>
        <AnimatePresence mode="wait">
          {loading ? (
            <LoadingScreen key="loading" />
          ) : (
            <AppLayout key="layout" />
          )}
        </AnimatePresence>
      </ClickSpark>
    </>
  );
}

export default App;
