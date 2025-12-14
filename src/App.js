import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import './styles/App.css';

// ScrollToTop component - This WILL work
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Multiple methods to ensure scroll works on all browsers
    const scrollToTop = () => {
      // Method 1: Standard window.scrollTo
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'auto' // 'auto' is more reliable than 'smooth'
      });
      
      // Method 2: Direct DOM manipulation (fallback)
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      
      // Method 3: For modern browsers
      if (typeof window !== 'undefined') {
        window.requestAnimationFrame(() => {
          window.scrollTo(0, 0);
        });
      }
    };

    // Execute immediately
    scrollToTop();
    
    // Execute again after a tiny delay to catch any late renders
    const timer = setTimeout(scrollToTop, 10);
    
    // Cleanup
    return () => clearTimeout(timer);
  }, [pathname]); // Re-run when pathname changes

  return null; // This component doesn't render anything
}

// Main App Component
function App() {
  return (
    <Router>
      {/* ScrollToTop must be INSIDE Router but BEFORE Routes */}
      <ScrollToTop />
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;