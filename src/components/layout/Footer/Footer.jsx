import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { useMotion } from '../../../app/providers/MotionProvider';
import { useMagnetic } from '../../../hooks/useMagnetic';
import { FOOTER_COLUMNS, SITE_META, SOCIAL_LINKS } from '../../../data/siteData';
import './Footer.css';

const LETTERS = ['T', 'A', 'N', 'V', 'O', 'X'];

export function Footer() {
  const location = useLocation();
  const isAbout = location.pathname === '/about';
  const footWordRef = useRef(null);
  const toTopRef = useRef(null);
  const { motion, navigateWithCurtain } = useMotion();

  useMagnetic(toTopRef, true);

  // Wordmark exact width scaling
  useEffect(() => {
    const footWord = footWordRef.current;
    if (!footWord) return undefined;

    const fitFootWord = () => {
      footWord.style.fontSize = '100px';
      const spans = [...footWord.querySelectorAll('span')];
      const natural = spans.reduce((w, sp) => w + sp.getBoundingClientRect().width, 0);
      if (natural > 0) {
        footWord.style.fontSize = `${Math.floor((footWord.clientWidth / natural) * 100 * 0.985)}px`;
      }
    };

    fitFootWord();
    window.addEventListener('resize', fitFootWord);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(fitFootWord);
    }

    return () => {
      window.removeEventListener('resize', fitFootWord);
    };
  }, []);

  // GSAP wordmark reveal
  useEffect(() => {
    const footWord = footWordRef.current;
    if (!motion || !footWord) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(footWord.querySelectorAll('span'), {
        yPercent: 100,
        duration: 1.4,
        stagger: 0.06,
        scrollTrigger: {
          trigger: footWord,
          start: 'top 95%',
          once: true,
        },
      });
    }, footWordRef);

    return () => ctx.revert();
  }, [motion, location.pathname]);

  const handleNavClick = (e, to) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    navigateWithCurtain(to);
  };

  const year = new Date().getFullYear();

  return (
    <footer className="tanvox-layout-footer-footer">
      <div className="tanvox-layout-footer-container">
        <div className="tanvox-layout-footer-foot-top">
          <div className="tanvox-layout-footer-foot-brand">
            <img
              className="tanvox-layout-footer-foot-logo"
              src={SITE_META.logo}
              alt={SITE_META.name}
              width="914"
              height="387"
              loading="lazy"
            />
            <p className="tanvox-layout-footer-foot-tag">
              People <i>·</i> Technology <i>·</i> Safer Tomorrow
            </p>
            <p className="tanvox-layout-footer-foot-about">
              Secure software, AI and digital products for ambitious teams.
            </p>
          </div>
          <div className="tanvox-layout-footer-foot-cols">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h4>{col.title}</h4>
                {col.links.map((item) => (
                  <a
                    key={item.label}
                    href={item.to}
                    onClick={(e) => handleNavClick(e, item.to)}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            ))}
            <div>
              <h4>Connect</h4>
              {SOCIAL_LINKS.map((social) => (
                <a key={social.label} href={social.href}>
                  {social.footerLabel || social.label}
                </a>
              ))}
              <a href={`mailto:${SITE_META.email}`}>Email</a>
            </div>
          </div>
        </div>

        <div ref={footWordRef} className="tanvox-layout-footer-foot-word" aria-hidden="true">
          {LETTERS.map((ch, idx) => (
            <span key={idx}>{ch}</span>
          ))}
        </div>

        <div className="tanvox-layout-footer-foot-bottom">
          <span>
            © <span className="tanvox-layout-footer-year">{year}</span> {SITE_META.name}. All rights reserved.
          </span>
          <span className="tanvox-layout-footer-foot-links">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </span>
          <a
            ref={toTopRef}
            href={isAbout ? '#top' : '#home'}
            className="tanvox-layout-footer-to-top tanvox-layout-footer-magnetic"
            aria-label="Back to top"
            onClick={(e) => handleNavClick(e, isAbout ? '/about#top' : '/#home')}
          >
            <svg viewBox="0 0 24 24">
              <path d="M12 19V5M6 11l6-6 6 6" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
