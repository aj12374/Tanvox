import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useMotion } from '../../../../app/providers/MotionProvider';
import { Button } from '../../../../components/common/Button/Button';
import './AboutHero.css';

export function AboutHero() {
  const bannerRef = useRef(null);
  const { motion, navigateWithCurtain } = useMotion();

  useEffect(() => {
    const banner = bannerRef.current;
    if (!motion || !banner) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        banner,
        { clipPath: 'inset(8% 6% 8% 6% round 32px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 32px)',
          ease: 'none',
          scrollTrigger: { trigger: banner, start: 'top 95%', end: 'top 35%', scrub: 0.6 },
        }
      );

      const img = banner.querySelector('img');
      if (img) {
        gsap.fromTo(
          img,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: 'none',
            scrollTrigger: { trigger: banner, start: 'top bottom', end: 'bottom top', scrub: true },
          }
        );
      }

      const badge = banner.querySelector('.tanvox-about-about-hero-banner-badge');
      if (badge) {
        gsap.from(badge, {
          y: 20,
          opacity: 0,
          duration: 1,
          delay: 1.2,
          ease: 'power3.out',
        });
      }
    }, bannerRef);

    return () => ctx.revert();
  }, [motion]);

  const handleHomeClick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    navigateWithCurtain('/');
  };

  return (
    <section className="tanvox-about-about-hero-page-hero" id="top">
      <div className="tanvox-about-about-hero-hero-aura" aria-hidden="true" />
      <div className="tanvox-about-about-hero-hero-gridlines" aria-hidden="true" />
      <div className="tanvox-about-about-hero-container">
        <nav className="tanvox-about-about-hero-breadcrumb" aria-label="Breadcrumb">
          <a href="/" onClick={handleHomeClick}>
            Home
          </a>
          <span>/</span>
          <span aria-current="page">About us</span>
        </nav>

        <div className="tanvox-about-about-hero-hero-eyebrow">
          <span className="tanvox-about-about-hero-pulse" />
          <span>People · Technology · Safer Tomorrow</span>
        </div>

        <h1 className="tanvox-about-about-hero-hero-title">
          <span className="tanvox-about-about-hero-line">
            <span className="tanvox-about-about-hero-line-in">Technology,</span>
          </span>
          <span className="tanvox-about-about-hero-line">
            <span className="tanvox-about-about-hero-line-in">
              built on <em className="tanvox-about-about-hero-serif">trust</em>
              <span className="tanvox-about-about-hero-dot">.</span>
            </span>
          </span>
        </h1>

        <div className="tanvox-about-about-hero-page-hero-grid">
          <p className="tanvox-about-about-hero-hero-copy">
            We&apos;re a team of engineers, designers and security specialists who build software
            that businesses can rely on today and keep growing with tomorrow.
          </p>
          <div className="tanvox-about-about-hero-hero-ctas">
            <Button to="/#contact" variant="primary" arrow>
              Work with us
            </Button>
          </div>
        </div>

        <div ref={bannerRef} className="tanvox-about-about-hero-about-banner">
          <img
            src="/assets/img/crm.jpg"
            alt="Tanvox team planning a project on a glass wall"
            width="900"
            height="600"
          />
          <div className="tanvox-about-about-hero-banner-badge">
            <i /> Senior teams · AI-accelerated · Secure by default
          </div>
        </div>
      </div>
    </section>
  );
}
