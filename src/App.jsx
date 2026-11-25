import { Outlet, useLocation } from 'react-router';
import { useEffect } from 'react';
import './App.css';
import Navbar from './Navbar/Navbar';
import ScrollToTop from './components/ScrollToTop';

function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content" className="page-content" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="footer-inner">
          <p>&copy; {new Date().getFullYear()} Md. Fahim Sarker Mridul</p>
          <div className="footer-links">
            <a href="https://github.com/fahiiim" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://linkedin.com/in/fahim153" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="mailto:fahimsarker0805@gmail.com">Email</a>
          </div>
        </div>
      </footer>
      <ScrollToTop />
    </div>
  );
}

export default App;
