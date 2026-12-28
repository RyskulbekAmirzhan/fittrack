import { Link } from 'react-router-dom';
import Logo from '../common/Logo';
import { footerLinks } from '../../data/navItems';
import { socialLinks } from '../../data/socialLinks';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <Logo />
          <p className="footer__text">Считай КБЖУ, планируй тренировки и следи за прогрессом.</p>
        </div>
        <ul className="footer__links">
          {footerLinks.map((l) => (
            <li key={l.id}><Link to={l.to}>{l.label}</Link></li>
          ))}
        </ul>
        <ul className="footer__social">
          {socialLinks.map((s) => (
            <li key={s.id}>
              <a href={s.url} target="_blank" rel="noreferrer"><span aria-hidden="true">{s.icon}</span> {s.platform}</a>
            </li>
          ))}
        </ul>
      </div>
      <p className="footer__copy">© 2026 FitTrack</p>
    </footer>
  );
}
