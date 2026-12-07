import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const MotionContext = createContext(null);

const store = {
  get(k) {
    try {
      return sessionStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set(k, v) {
    try {
      sessionStorage.setItem(k, v);
    } catch {
      /* storage blocked */
    }
  },
};

export function formatCount(el, v) {
  const dec = parseInt(el.dataset.decimals || '0', 10);
  return v.toFixed(dec) + (el.dataset.suffix || '');
}

export function countUpElement(el) {
  if (!el || el._counted) return;
  el._counted = true;
  const target = parseFloat(el.dataset.count || '0');
  const o = { v: 0 };
  gsap.to(o, {
    v: target,
    duration: 2.2,
    ease: 'power3.out',
    onUpdate: () => {
      el.textContent = formatCount(el, o.v);
    },
  });
}

export function MotionProvider({ children }) {
  const location = useLocation();
  const navigate = useNavigate();

  const [reduce, setReduce] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [finePointer, setFinePointer] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(hover: hover) and (pointer: fine)').matches
      : false
  );
  const motion = !reduce;

  const [showPreloader, setShowPreloader] = useState(() => {
    if (typeof window === 'undefined') return false;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return !reduced && !store.get('tvx-visited');
  });

  const [menuOpen, setMenuOpenState] = useState(false);
  const [scrollVelocity, setScrollVelocity] = useState(0);

  const lenisRef = useRef(null);
  const scrollVelRef = useRef(0);
  const curtainRef = useRef(null);
  const preloaderRef = useRef(null);
  const firstVisitPendingRef = useRef(
    typeof window !== 'undefined' ? !store.get('tvx-visited') : false
  );
  const hasAnimatedNavRef = useRef(false);
  const navigatingRef = useRef(false);
  const menuTlRef = useRef(null);

  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
  }, []);

  useEffect(() => {
    const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqPointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const onReduce = (e) => setReduce(e.matches);
    const onPointer = (e) => setFinePointer(e.matches);
    mqReduce.addEventListener('change', onReduce);
    mqPointer.addEventListener('change', onPointer);
    return () => {
      mqReduce.removeEventListener('change', onReduce);
      mqPointer.removeEventListener('change', onPointer);
    };
  }, []);

  useEffect(() => {
    if (motion) {
      document.documentElement.classList.add('js');
    } else {
      document.documentElement.classList.remove('js');
      document.querySelectorAll('[data-count]').forEach((el) => {
        el.textContent = formatCount(el, parseFloat(el.dataset.count || '0'));
      });
    }
  }, [motion]);

  // Lenis + GSAP ticker setup
  useEffect(() => {
    if (!motion) return undefined;

    gsap.defaults({ ease: 'expo.out' });

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', (e) => {
      ScrollTrigger.update();
      scrollVelRef.current = e.velocity || 0;
      setScrollVelocity(e.velocity || 0);
    });

    const onTick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [motion]);

  const scrollToTarget = useCallback(
    (target, immediate = false) => {
      const el = typeof target === 'string' ? document.querySelector(target) : target;
      if (!el) return;
      const offset = el.id === 'home' || el.id === 'top' ? 0 : -60;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(el, { offset, duration: 1.6, immediate: !!immediate });
      } else {
        window.scrollTo({
          top: el.getBoundingClientRect().top + window.scrollY + offset,
          behavior: immediate || reduce ? 'auto' : 'smooth',
        });
      }
    },
    [reduce]
  );

  const toggleMenu = useCallback(
    (force) => {
      const menu = document.querySelector('#menu');
      const burger = document.querySelector('.tanvox-layout-navbar-burger');
      if (!menu) return;
      const open =
        typeof force === 'boolean'
          ? force
          : !document.body.classList.contains('tanvox-layout-navbar-menu-open');

      if (open) {
        document.body.classList.add('tanvox-layout-navbar-menu-open');
        setMenuOpenState(true);
        if (menuTlRef.current) {
          menuTlRef.current.timeScale(1).play();
        } else {
          const bg = document.querySelector('.tanvox-layout-navbar-menu-bg');
          if (bg) bg.style.clipPath = 'none';
        }
        lenisRef.current?.stop();
      } else {
        setMenuOpenState(false);
        if (menuTlRef.current) {
          menuTlRef.current.timeScale(1.6).reverse();
          menuTlRef.current.eventCallback('onReverseComplete', () => {
            document.body.classList.remove('tanvox-layout-navbar-menu-open');
          });
        } else {
          document.body.classList.remove('tanvox-layout-navbar-menu-open');
        }
        lenisRef.current?.start();
      }

      if (burger) {
        burger.setAttribute('aria-expanded', String(open));
        burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      }
      menu.setAttribute('aria-hidden', String(!open));
    },
    []
  );

  const runHeroIntro = useCallback(() => {
    const qa = (s) => [...document.querySelectorAll(s)];
    const introLines = qa(
      ':is(.tanvox-home-hero-hero-title, .tanvox-about-about-hero-hero-title) :is(.tanvox-home-hero-line-in, .tanvox-about-about-hero-line-in)'
    );
    const introFades = qa(
      '.tanvox-about-about-hero-breadcrumb, .tanvox-about-about-hero-hero-eyebrow, .tanvox-home-hero-hero-copy, .tanvox-about-about-hero-hero-copy, .tanvox-home-hero-hero-ctas, .tanvox-about-about-hero-hero-ctas, .tanvox-home-hero-hero-meta'
    );
    const globeEl = qa('.tanvox-home-hero-globe');
    const chips = qa('.tanvox-home-hero-hero-chip');
    const navInner = qa('.tanvox-layout-navbar-nav-inner');

    const tl = gsap.timeline();
    const step = (t, v, at) => {
      if (t.length) tl.to(t, v, at);
    };

    step(introLines, { yPercent: 0, duration: 1.4, stagger: 0.1 }, 0);
    step(globeEl, { opacity: () => (window.innerWidth < 961 ? 0.55 : 1), scale: 1, duration: 2.4 }, 0);
    step(navInner, { opacity: 1, y: 0, duration: 1.2 }, 0.2);
    step(introFades, { opacity: 1, y: 0, duration: 1.2, stagger: 0.08 }, 0.3);
    step(chips, { opacity: 1, scale: 1, duration: 1.2, stagger: 0.18, ease: 'back.out(1.7)' }, 0.9);
    tl.add(
      () => qa('.tanvox-home-hero-hero-trust [data-count]').forEach(countUpElement),
      0.7
    );
    chips.forEach((chip, i) =>
      gsap.to(chip, {
        y: i ? 12 : -14,
        duration: 3 + i,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 2,
      })
    );
  }, []);

  const introDone = useCallback(
    (hash) => {
      lenisRef.current?.start();
      ScrollTrigger.refresh();
      const targetHash = hash || window.location.hash;
      if (targetHash && document.querySelector(targetHash)) {
        setTimeout(() => scrollToTarget(targetHash, true), 50);
      }
    },
    [scrollToTarget]
  );

  // Page entry: preloader on first visit, curtain lift on return / route navigation
  useLayoutEffect(() => {
    const qa = (s) => [...document.querySelectorAll(s)];

    if (!motion) {
      setShowPreloader(false);
      qa('[data-count]').forEach((el) => {
        el.textContent = formatCount(el, parseFloat(el.dataset.count || '0'));
      });
      if (location.hash && document.querySelector(location.hash)) {
        setTimeout(() => scrollToTarget(location.hash, true), 50);
      } else {
        window.scrollTo(0, 0);
      }
      return undefined;
    }

    const introLines = qa(
      ':is(.tanvox-home-hero-hero-title, .tanvox-about-about-hero-hero-title) :is(.tanvox-home-hero-line-in, .tanvox-about-about-hero-line-in)'
    );
    const introFades = qa(
      '.tanvox-about-about-hero-breadcrumb, .tanvox-about-about-hero-hero-eyebrow, .tanvox-home-hero-hero-copy, .tanvox-about-about-hero-hero-copy, .tanvox-home-hero-hero-ctas, .tanvox-about-about-hero-hero-ctas, .tanvox-home-hero-hero-meta'
    );
    const globeEl = qa('.tanvox-home-hero-globe');
    const chips = qa('.tanvox-home-hero-hero-chip');
    const navInner = qa('.tanvox-layout-navbar-nav-inner');

    const setIf = (t, v) => {
      if (t.length) gsap.set(t, v);
    };
    setIf(introLines, { yPercent: 115 });
    setIf(introFades, { opacity: 0, y: 36 });
    setIf(globeEl, { opacity: 0, scale: 0.8 });
    setIf(chips, { opacity: 0, scale: 0.7 });
    if (!hasAnimatedNavRef.current) {
      setIf(navInner, { opacity: 0, y: -24 });
    }

    const firstVisit = firstVisitPendingRef.current;

    window.scrollTo(0, 0);
    lenisRef.current?.stop();

    const curtain = curtainRef.current;
    const pre = preloaderRef.current;
    let activeTl = null;

    if (firstVisit && pre) {
      if (curtain) gsap.set(curtain, { clipPath: 'inset(100% 0% 0% 0%)' });
      gsap.set(pre, { clipPath: 'inset(0% 0% 0% 0%)' });
      gsap.set(pre.querySelector('.tanvox-common-loader-pl-logo img'), { y: '110%', yPercent: 0 });
      gsap.set(pre.querySelectorAll('.tanvox-common-loader-pl-tag'), { opacity: 0 });
      gsap.set(pre.querySelector('.tanvox-common-loader-pl-bar i'), { scaleX: 0 });
      gsap.set(
        [
          pre.querySelector('.tanvox-common-loader-pl-top'),
          pre.querySelector('.tanvox-common-loader-pl-bottom'),
        ],
        { opacity: 1 }
      );
      const num = pre.querySelector('.tanvox-common-loader-pl-num');
      if (num) num.textContent = '0';
      const counter = { v: 0 };
      activeTl = gsap
        .timeline({
          onComplete: () => {
            firstVisitPendingRef.current = false;
            hasAnimatedNavRef.current = true;
            store.set('tvx-visited', '1');
            document.documentElement.classList.add('tanvox-common-loader-is-return');
            setShowPreloader(false);
            introDone(location.hash);
          },
        })
        .to(pre.querySelector('.tanvox-common-loader-pl-logo img'), { y: 0, duration: 1.2 })
        .to(pre.querySelectorAll('.tanvox-common-loader-pl-tag'), { opacity: 1, duration: 0.6, stagger: 0.15, ease: 'power2.out' }, 0.1)
        .to(
          counter,
          {
            v: 100,
            duration: 1.7,
            ease: 'power3.inOut',
            onUpdate: () => {
              if (num) num.textContent = String(Math.round(counter.v));
            },
          },
          0
        )
        .to(pre.querySelector('.tanvox-common-loader-pl-bar i'), { scaleX: 1, duration: 1.7, ease: 'power3.inOut' }, 0)
        .to(pre.querySelector('.tanvox-common-loader-pl-logo img'), { yPercent: -110, duration: 0.7, ease: 'expo.in' }, '+=0.1')
        .to([pre.querySelector('.tanvox-common-loader-pl-top'), pre.querySelector('.tanvox-common-loader-pl-bottom')], { opacity: 0, duration: 0.4 }, '<')
        .to(pre, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.1, ease: 'expo.inOut' }, '-=0.25')
        .add(runHeroIntro, '-=0.65');
    } else {
      store.set('tvx-visited', '1');
      document.documentElement.classList.add('tanvox-common-loader-is-return');
      setShowPreloader(false);
      if (curtain) {
        activeTl = gsap
          .timeline({
            onComplete: () => {
              hasAnimatedNavRef.current = true;
              navigatingRef.current = false;
              introDone(location.hash);
            },
          })
          .set(curtain, { clipPath: 'inset(0% 0% 0% 0%)' })
          .to(curtain, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.9, ease: 'power4.inOut', delay: 0.1 })
          .add(runHeroIntro, 0.45);
      } else {
        hasAnimatedNavRef.current = true;
        runHeroIntro();
        introDone(location.hash);
      }
    }

    return () => {
      activeTl?.kill();
      qa('.hero-trust [data-count]').forEach((el) => {
        el._counted = false;
      });
    };
  }, [location.pathname, motion, runHeroIntro, introDone, location.hash, scrollToTarget]);

  const navigateWithCurtain = useCallback(
    (to) => {
      // Normalize destination
      const [rawPath, hash] = to.split('#');
      const targetPath = rawPath || location.pathname;
      const samePage = targetPath === location.pathname;

      if (samePage && hash) {
        const targetEl = document.querySelector(`#${hash}`);
        if (document.body.classList.contains('tanvox-layout-navbar-menu-open')) {
          toggleMenu(false);
          if (targetEl) setTimeout(() => scrollToTarget(targetEl), 450);
        } else if (targetEl) {
          scrollToTarget(targetEl);
        }
        return;
      }

      if (samePage && !hash) {
        if (document.body.classList.contains('tanvox-layout-navbar-menu-open')) {
          toggleMenu(false);
        }
        scrollToTarget(document.querySelector('#home') || document.querySelector('#top') || document.body);
        return;
      }

      if (navigatingRef.current) return;

      const dest = hash ? `${targetPath}#${hash}` : targetPath;
      if (document.body.classList.contains('tanvox-layout-navbar-menu-open')) {
        toggleMenu(false);
      }

      if (!motion || !curtainRef.current) {
        navigate(dest);
        return;
      }

      navigatingRef.current = true;
      lenisRef.current?.stop();
      gsap.fromTo(
        curtainRef.current,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.75,
          ease: 'power4.inOut',
          onComplete: () => {
            navigate(dest);
          },
        }
      );
    },
    [location.pathname, motion, navigate, scrollToTarget, toggleMenu]
  );

  return (
    <MotionContext.Provider
      value={{
        motion,
        reduce,
        finePointer,
        lenisRef,
        scrollVelRef,
        scrollVelocity,
        scrollToTarget,
        navigateWithCurtain,
        showPreloader,
        preloaderRef,
        curtainRef,
        menuOpen,
        toggleMenu,
        menuTlRef,
      }}
    >
      {children}
    </MotionContext.Provider>
  );
}

export function useMotion() {
  const ctx = useContext(MotionContext);
  if (!ctx) throw new Error('useMotion must be used within MotionProvider');
  return ctx;
}
