import { useEffect, useState } from 'react';
import { Logo } from './Logo';
import { CloseIcon, MenuIcon } from './Icons';

const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#speaking', label: 'Speaking' },
  { href: '#writing', label: 'Writing' },
  { href: '#contact', label: 'Contact' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <a className="skip-link" href="#top">
        Skip to main content
      </a>
      <header className={scrolled ? 'is-scrolled' : undefined}>
        <div className="wrap">
          <a className="brand" href="#top" aria-label="Bolanle Oyewole — Home">
            <Logo size={34} />
            <span className="name">Bolanle Oyewole</span>
          </a>
          <nav aria-label="Main">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <a className="btn header-cta" href="#services">
            Work with me
          </a>
          <button
            type="button"
            className="menu-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
        {menuOpen && (
          <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            ))}
            <a className="btn" href="#services" onClick={() => setMenuOpen(false)}>
              Work with me
            </a>
          </nav>
        )}
      </header>
    </>
  );
}
