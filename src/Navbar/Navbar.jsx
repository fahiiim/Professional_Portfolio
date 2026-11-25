import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router';
import { ChevronDown, Menu, X } from 'lucide-react';

const primaryItems = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Experience', to: '/experience' },
  { label: 'Projects', to: '/projects' },
  { label: 'Open Source', to: '/open-source' },
];
const moreItems = [
  { label: 'Education', to: '/education' },
  { label: 'Skills & Toolkit', to: '/skills' },
  { label: 'Recognition', to: '/achievements' },
  { label: 'Certificates', to: '/certificates' },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const moreRef = useRef(null);
  const toggleRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const closeMenus = (event) => {
      if (event.type === 'keydown' && event.key !== 'Escape') return;
      const moreWasOpen = moreRef.current?.open;
      if (event.type === 'keydown' || !moreRef.current?.contains(event.target)) {
        if (moreRef.current) moreRef.current.open = false;
      }
      if (event.type === 'keydown') {
        if (open) {
          setOpen(false);
          toggleRef.current?.focus();
        } else if (moreWasOpen) {
          moreRef.current.querySelector('summary')?.focus();
        }
      }
    };
    document.addEventListener('pointerdown', closeMenus);
    document.addEventListener('keydown', closeMenus);
    return () => {
      document.removeEventListener('pointerdown', closeMenus);
      document.removeEventListener('keydown', closeMenus);
    };
  }, [open]);

  const closeMenus = () => {
    setOpen(false);
    if (moreRef.current) moreRef.current.open = false;
  };

  return (
    <nav className="site-nav" aria-label="Main navigation">
      <div className="nav-inner">
        <NavLink to="/" className="site-brand" onClick={closeMenus} aria-label="Fahim Sarker, home">
          <span className="brand-monogram" aria-hidden="true">fs.</span>
          <span className="brand-name">Fahim Sarker<span className="brand-caption">AI Engineer & Developer</span></span>
        </NavLink>
        <div className="desktop-nav">
          {primaryItems.map((item) => <NavLink key={item.to} to={item.to} end className="nav-link" onClick={closeMenus}>{item.label}</NavLink>)}
          <details className="nav-more" ref={moreRef}>
            <summary className="nav-link" style={moreItems.some((item) => item.to === pathname) ? { color: 'var(--ink)' } : undefined}>
              More <ChevronDown size={13} aria-hidden="true" />
            </summary>
            <div className="nav-dropdown">
              {moreItems.map((item) => <NavLink key={item.to} to={item.to} className="nav-link" onClick={closeMenus}>{item.label}</NavLink>)}
            </div>
          </details>
        </div>
        <NavLink to="/contact" className="classic-button classic-button--primary nav-contact" onClick={closeMenus}>Let’s talk</NavLink>
        <button ref={toggleRef} type="button" className="mobile-toggle" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      {open && <div className="mobile-nav" id="mobile-navigation">
        {[...primaryItems, ...moreItems, { label: 'Contact', to: '/contact' }].map((item) => <NavLink key={item.to} to={item.to} end className="nav-link" onClick={closeMenus}>{item.label}</NavLink>)}
      </div>}
    </nav>
  );
};

export default Navbar;
