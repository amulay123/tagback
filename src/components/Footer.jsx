import { SUPPORT_EMAIL, WHATSAPP_URL } from '../config.js';

const FOOTER_LINKS = [
  { href: '#how', label: 'How it works' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
  { href: '#top', label: 'Privacy' },
  { href: '#top', label: 'Terms' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <div className="footer-brand">
          <span className="footer-name">TagBack <span className="footer-by">by WeSafeQR</span></span>
          <span>Dreamworks Alliance Pvt Ltd, Pune, India</span>
          <span className="footer-contacts">
            <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener">WhatsApp us</a>
          </span>
        </div>
        <nav className="footer-nav" aria-label="Footer">
          {FOOTER_LINKS.map((link) => (
            <a key={link.label} href={link.href}>{link.label}</a>
          ))}
        </nav>
        <span>© 2026 WeSafeQR. All rights reserved.</span>
      </div>
    </footer>
  );
}
