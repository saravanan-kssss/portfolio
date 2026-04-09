import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import { useEffect } from 'react';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.25 } },
};

function PageWrapper({ children }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="enter"
      exit="exit"
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const location = useLocation();

  return (
    <div className="noise-overlay min-h-screen flex flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={<PageWrapper><HomePage /></PageWrapper>}
            />
            <Route
              path="/projects"
              element={<PageWrapper><ProjectsPage /></PageWrapper>}
            />
            <Route
              path="/projects/:id"
              element={<PageWrapper><ProjectDetailPage /></PageWrapper>}
            />
            <Route
              path="/about"
              element={<PageWrapper><AboutPage /></PageWrapper>}
            />
            <Route
              path="/contact"
              element={<PageWrapper><ContactPage /></PageWrapper>}
            />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}
