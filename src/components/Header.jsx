import { useState } from 'react';
import { NAV_LINKS } from '../config.js';
import { LogoMark, MenuIcon } from './Icons.jsx';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="wrap header-bar">
        <a href="#top" className="logo">
          <LogoMark />
          <span className="logo-name">TagBack</span>
          <span className="logo-by hide-sm">by WeSafeQR</span>
        </a>
        <nav className="nav hide-sm" aria-label="Main">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>{link.label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <a className="btn btn-p" href="#contact">Talk to us</a>
          <button
            className="menu-btn show-sm"
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <MenuIcon />
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav id="mobile-menu" aria-label="Mobile" className="wrap mobile-nav">
          {NAV_LINKS.map((link) => (
            <a key={link.href} className="mlink" href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
