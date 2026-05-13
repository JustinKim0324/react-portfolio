import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ThemeToggle } from '../ThemeToggle/ThemeToggle';
import styles from './Navbar.module.css';

const NAV_LINKS = [
  { to: '/', label: '홈' },
  { to: '/about', label: '소개' },
  { to: '/projects', label: '프로젝트' },
  { to: '/contact', label: '연락' },
];

export function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location]);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <nav className={`${styles.nav} container`}>
        <NavLink to="/" className={styles.logo}>
          &lt;Dev /&gt;
        </NavLink>

        <ul className={`${styles.links} ${open ? styles.open : ''}`}>
          {NAV_LINKS.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `${styles.link} ${isActive ? styles.active : ''}`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <ThemeToggle theme={theme} toggle={toggleTheme} />
          <button
            className={`${styles.hamburger} ${open ? styles.hamburgerOpen : ''}`}
            onClick={() => setOpen(o => !o)}
            aria-label="메뉴 열기/닫기"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {open && <div className={styles.backdrop} onClick={() => setOpen(false)} />}
    </header>
  );
}
