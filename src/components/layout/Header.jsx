import { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../common/Logo';
import Navigation from './Navigation';
import UserMenu from './UserMenu';
import { navItems } from '../../data/navItems';
import { useTheme } from '../../context/ThemeContext';
import { useDiary } from '../../context/DiaryContext';

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const { portions } = useDiary();
  const [open, setOpen] = useState(false); // мобильное меню

  return (
    <header className="header">
      <div className="container header__inner">
        <Logo />
        <button type="button" className="header__burger" aria-expanded={open} aria-controls="header-menu" aria-label="Меню" onClick={() => setOpen((o) => !o)}>
          ☰
        </button>
        <div id="header-menu" className={`header__menu ${open ? 'is-open' : ''}`}>
          <Navigation items={navItems} onNavigate={() => setOpen(false)} />
          <div className="header__tools">
            <Link to="/diary" className="header__diary" aria-label={`Дневник, порций: ${portions}`} onClick={() => setOpen(false)}>
              <span aria-hidden="true">🍽️</span> <span className="header__count">{portions}</span>
            </Link>
            <button type="button" className="header__theme" onClick={toggleTheme} aria-label="Переключить тему">
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
            <UserMenu />
          </div>
        </div>
      </div>
    </header>
  );
}
