import React from 'react';
import { useLanguage } from '../i18n/useLanguage.js';

export default function Footer({ simple = false }) {
  const { t } = useLanguage();

  const handleServiceClick = (e) => {
    e.preventDefault();
    if (window.location.pathname === '/') {
      window.lenis?.scrollTo('#services');
    } else {
      window.location.href = '/#services';
    }
  };

  if (simple) {
    return (
      <footer className="footer" role="contentinfo">
        <div className="container">
          <div className="footer-btm">
            <p>
              &copy; {new Date().getFullYear()} Craft The Design Studio. {t.footer.rights}
              <a href="https://shivrajsinh.in" target="_blank" rel="noopener noreferrer" style={{ marginLeft: '12px', opacity: 0.65, textDecoration: 'underline' }}>{t.footer.developedBy}</a>
            </p>
            <p>{t.common.morbiRajkotIndia}</p>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <img src="/Logo.png" alt="Craft The Design Studio" className="footer-logo" loading="lazy" width="156" height="50" />
            <p className="footer-tagline">{t.footer.tagline}</p>
            <p className="footer-sub">{t.footer.sub}</p>
            <a
              href="https://instagram.com/craft_design_studio1"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-ig"
              aria-label="Follow Craft The Design Studio on Instagram"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <span>@craft_design_studio1</span>
            </a>
          </div>
          <div className="footer-cols">
            <nav className="footer-col" aria-label="Services navigation">
              <h5>{t.footer.servicesTitle}</h5>
              {t.footer.serviceLinks.map((label, i) => (
                <a key={i} href="#services" onClick={handleServiceClick}>{label}</a>
              ))}
            </nav>
            <nav className="footer-col" aria-label="Projects navigation">
              <h5>{t.footer.projectsTitle}</h5>
              <a href="/project/flora-11/">Flora 11</a>
              <a href="/project/golden-heights/">Golden Heights</a>
              <a href="/project/silver-heights/">Silver Heights</a>
              <a href="/project/office-design/">Office Design</a>
              <a href="/project/sthapatya/">Sthapatya</a>
              <a href="/project/twin-tower/">Twin Tower</a>
            </nav>
            <nav className="footer-col" aria-label="Studio navigation">
              <h5>{t.footer.studioTitle}</h5>
              <a href="/" onClick={(e) => { e.preventDefault(); window.lenis?.scrollTo(0); window.location.href='/'; }}>{t.common.home}</a>
              <a href="/interior-designer-rajkot/">{t.footer.rajkotLink}</a>
              <a href="/about/">{t.nav.about}</a>
              <a href="/blog/">{t.footer.blogLink}</a>
              <a href="/contact/">{t.nav.contact}</a>
            </nav>
            <div className="footer-col">
              <h5>{t.footer.locationsTitle}</h5>
              <address>
                <p>{t.common.morbiAddressShort1}<br />{t.common.morbiAddressShort2}<br />{t.common.morbiAddressShort3}</p>
                <br />
                <p>{t.common.rajkotAddressLine1}<br />{t.common.rajkotAddressLine2}</p>
                <br />
                <p style={{ opacity: 0.85 }}>{t.common.hoursShort}</p>
              </address>
            </div>
          </div>
        </div>
        <div className="footer-btm">
          <p>
            &copy; {new Date().getFullYear()} Craft The Design Studio. {t.footer.rights}
            <a href="https://shivrajsinh.in" target="_blank" rel="noopener noreferrer" style={{ marginLeft: '12px', opacity: 0.65, textDecoration: 'underline' }}>{t.footer.developedBy}</a>
          </p>
          <p>{t.common.morbiRajkotIndia}</p>
        </div>
      </div>
    </footer>
  );
}
