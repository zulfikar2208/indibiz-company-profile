import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Stats, { formatStat } from './components/Stats.jsx';
import Partners from './components/Partners.jsx';
import Services from './components/Services.jsx';
import PricingSection from './components/PricingSection.jsx';
import SolutionsStack from './components/SolutionsStack.jsx';
import Process from './components/Process.jsx';
import Testimonials from './components/Testimonials.jsx';
import Faq from './components/Faq.jsx';
import Contact from './components/Contact.jsx';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const root = useRef(null);
  const [selectedPackage, setSelectedPackage] = useState('');

  // Integrasi tunggal Lenis + GSAP ticker + ScrollTrigger (aman terhadap React StrictMode).
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let lenis = null;
    let updateLenis = null;
    let disposed = false;

    const stopLenis = () => {
      if (updateLenis) {
        gsap.ticker.remove(updateLenis);
        updateLenis = null;
      }
      if (lenis) {
        lenis.off('scroll', ScrollTrigger.update);
        lenis.destroy();
        lenis = null;
      }
    };

    const startLenis = () => {
      if (disposed || reducedMotion.matches || lenis) return;
      lenis = new Lenis({
        duration: 1.25,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 0.85,
        touchMultiplier: 1.2,
        autoRaf: false,
      });

      if (document.body.style.overflow === 'hidden') {
        lenis.stop();
      }

      lenis.on('scroll', ScrollTrigger.update);
      updateLenis = (time) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(updateLenis);
      gsap.ticker.lagSmoothing(0);
    };

    startLenis();

    const onMotionChange = (e) => {
      if (e.matches) stopLenis();
      else startLenis();
      ScrollTrigger.refresh();
    };

    const onAnchorClick = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link || !lenis) return;
      const hash = link.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.getElementById(hash.slice(1));
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -72, duration: 1.25 });
      window.history.replaceState(null, '', hash);
    };

    // Sinkronkan status scroll Lenis saat menu mobile mengunci scroll body.
    const bodyObserver = new MutationObserver(() => {
      if (!lenis) return;
      if (document.body.style.overflow === 'hidden') lenis.stop();
      else lenis.start();
    });
    bodyObserver.observe(document.body, { attributes: true, attributeFilter: ['style'] });

    const refresh = () => {
      if (!disposed) ScrollTrigger.refresh();
    };

    document.addEventListener('click', onAnchorClick);
    reducedMotion.addEventListener('change', onMotionChange);
    window.addEventListener('load', refresh);
    document.fonts?.ready?.then(refresh);

    return () => {
      disposed = true;
      document.removeEventListener('click', onAnchorClick);
      reducedMotion.removeEventListener('change', onMotionChange);
      window.removeEventListener('load', refresh);
      bodyObserver.disconnect();
      stopLenis();
    };
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.word > span', { yPercent: 110, duration: 1, stagger: 0.07, ease: 'power4.out', force3D: true });
        gsap.from('.hero__foot, .net', { y: 36, autoAlpha: 0, duration: 0.85, delay: 0.45, stagger: 0.14, ease: 'power3.out', force3D: true });

        // Panel hero membesar halus mengikuti progress scroll.
        gsap.fromTo(
          '.net',
          { scale: 0.94 },
          {
            scale: 1,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: '.net',
              start: 'top 90%',
              end: 'top 20%',
              scrub: 1,
              invalidateOnRefresh: true,
            },
          },
        );

        gsap.set('.reveal', { y: 36, autoAlpha: 0 });
        ScrollTrigger.batch('.reveal', {
          start: 'top 90%',
          once: true,
          onEnter: (els) => gsap.to(els, {
            y: 0,
            autoAlpha: 1,
            duration: 0.75,
            stagger: 0.08,
            ease: 'power3.out',
            force3D: true,
            overwrite: 'auto',
          }),
        });

        gsap.utils.toArray('.count').forEach((el) => {
          const { value, decimals } = el.dataset;
          const state = { n: 0 };
          el.textContent = formatStat(0, +decimals);
          gsap.to(state, {
            n: +value,
            duration: 1.6,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
            onUpdate: () => { el.textContent = formatStat(state.n, +decimals); },
          });
        });

        // Garis proses terisi lembut mengikuti scroll: horizontal di desktop, vertikal di mobile.
        const axis = window.matchMedia('(min-width: 901px)').matches ? 'scaleX' : 'scaleY';
        gsap.fromTo(
          '.timeline__line span',
          { [axis]: 0 },
          {
            [axis]: 1,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: '.timeline',
              start: 'top 75%',
              end: 'bottom 55%',
              scrub: 1,
              invalidateOnRefresh: true,
            },
          },
        );

        gsap.utils.toArray('.step').forEach((el, i) => {
          ScrollTrigger.create({
            trigger: '.timeline',
            start: () => (axis === 'scaleX' ? `top+=${i * 60} 70%` : `top+=${el.offsetTop} 70%`),
            onEnter: () => el.classList.add('is-on'),
            onLeaveBack: () => el.classList.remove('is-on'),
          });
        });

        return () => gsap.utils.toArray('.step').forEach((el) => el.classList.remove('is-on'));
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.utils.toArray('.step').forEach((el) => el.classList.add('is-on'));
        gsap.set('.timeline__line span', { scale: 1 });
      });

      return () => mm.revert();
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={root}>
      <a className="skip" href="#main">Lompat ke konten</a>
      <Navbar />
      <main id="main">
        <Hero />
        <Stats />
        <Partners />
        <Services />
        <PricingSection onSelectPackage={setSelectedPackage} />
        <SolutionsStack />
        <Process />
        <Testimonials />
        <Faq />
      </main>
      <Contact selectedPackage={selectedPackage} />
    </div>
  );
}
