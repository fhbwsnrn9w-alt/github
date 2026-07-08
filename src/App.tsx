import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useState, createContext, useContext, useCallback } from 'react';
import Navbar from '@/components/layout/Navbar';
import MobileNav from '@/components/layout/MobileNav';
import Toast, { type ToastMessage } from '@/components/common/Toast';
import Home from '@/pages/Home';
import Courses from '@/pages/Courses';
import LearnVocabulary from '@/pages/LearnVocabulary';
import LearnGrammar from '@/pages/LearnGrammar';
import LearnSpeaking from '@/pages/LearnSpeaking';
import LearnListening from '@/pages/LearnListening';
import Profile from '@/pages/Profile';
import Community from '@/pages/Community';
import Login from '@/pages/Login';

interface ToastContextType {
  showToast: (message: string, type?: 'success' | 'error') => void;
}

const ToastContext = createContext<ToastContextType>({ showToast: () => {} });

export const useToast = () => useContext(ToastContext);

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.2 }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/learn/vocabulary" element={<LearnVocabulary />} />
          <Route path="/learn/grammar" element={<LearnGrammar />} />
          <Route path="/learn/speaking" element={<LearnSpeaking />} />
          <Route path="/learn/listening" element={<LearnListening />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/community" element={<Community />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = useCallback((message: string, type: 'success' | 'error' = 'success') => {
    const id = Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev, { id, message, type }]);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      <Router>
        <div className="min-h-screen bg-cream">
          <Navbar />
          <main>
            <AnimatedRoutes />
          </main>
          <MobileNav />
          <Toast toasts={toasts} onRemove={removeToast} />
        </div>
      </Router>
    </ToastContext.Provider>
  );
}
