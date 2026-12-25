import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, Info, Sparkles, Wrench } from 'lucide-react';
import { installationFee, pricingNotes, pricingTabs, SOURCE_URL } from '../data/content';
import './PricingSection.css';

gsap.registerPlugin(ScrollTrigger);

export default function PricingSection({ onSelectPackage }) {
  const [activeTab, setActiveTab] = useState(pricingTabs[0].id);
  const [selectedPlanId, setSelectedPlanId] = useState(null);
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const didMount = useRef(false);

  const currentIndex = Math.max(0, pricingTabs.findIndex((t) => t.id === activeTab));
  const currentTab = pricingTabs[currentIndex];

  // Entrance fade-up when section enters the viewport (respects prefers-reduced-motion).
  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.pricing__enter', {
          y: 28,
          autoAlpha: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          force3D: true,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
        });

        gsap.from('.price-card', {
          y: 26,
          autoAlpha: 0,
          duration: 0.65,
          stagger: 0.06,
          ease: 'power3.out',
          force3D: true,
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 85%',
            once: true,
          },
        });
      });
      return () => mm.revert();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Smooth stagger transition whenever the user switches package category tabs.
  useEffect(() => {
    if (!didMount.current) {
      didMount.current = true;
      return;
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !gridRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.price-card',
        { y: 18, autoAlpha: 0, scale: 0.98 },
        {
          y: 0,
          autoAlpha: 1,
          scale: 1,
          duration: 0.48,
          stagger: 0.045,
          ease: 'power3.out',
          force3D: true,
          overwrite: 'auto',
          clearProps: 'transform,opacity,visibility',
        },
      );
    }, gridRef);

    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, [activeTab]);

  const handleTabKeyDown = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const nextIndex = e.key === 'ArrowRight'
      ? (currentIndex + 1) % pricingTabs.length
      : (currentIndex - 1 + pricingTabs.length) % pricingTabs.length;
    setActiveTab(pricingTabs[nextIndex].id);
  };

  const handleChoosePlan = (plan) => {
    setSelectedPlanId(plan.id);
    const optionValue = `${currentTab.label} ${plan.speed} ${plan.unit} — ${plan.price}${currentTab.isPromo ? ' (promo)' : ' (normal)'}`;
    onSelectPackage?.(optionValue);
  };

  return (
    <section id="packages" ref={sectionRef} className="section pricing" aria-labelledby="pricing-title">
      <div className="wrap">
        <header className="pricing__head pricing__enter">
          <span className="pricing__eyebrow">Daftar Paket Indibiz</span>
          <h2 id="pricing-title" className="title">Choose the Right Internet Plan for Your Business</h2>
          <p className="pricing__sub">
            Temukan solusi konektivitas terbaik untuk mendukung produktivitas dan pertumbuhan bisnis Anda.
          </p>
        </header>

        <div className="pricing__tabs-wrap pricing__enter">
          <div className="pricing__tabs" role="tablist" aria-label="Kategori paket internet Indibiz" onKeyDown={handleTabKeyDown}>
            <span
              className="pricing__tab-indicator"
              aria-hidden="true"
              style={{ transform: `translateX(${currentIndex * 100}%)` }}
            />
            {pricingTabs.map((tab) => {
              const isActive = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${tab.id}`}
                  tabIndex={isActive ? 0 : -1}
                  className={`pricing__tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <span className="pricing__tab-label">{tab.label}</span>
                  <span className="pricing__tab-meta">{tab.ratio}</span>
                </button>
              );
            })}
          </div>
          <p className="pricing__tab-desc">{currentTab.description}</p>
        </div>

        <div
          id={`panel-${currentTab.id}`}
          ref={gridRef}
          className="pricing__grid"
          role="tabpanel"
          aria-labelledby={`tab-${currentTab.id}`}
        >
          {currentTab.plans.map((plan) => {
            const isSelected = selectedPlanId === plan.id;
            return (
              <article
                key={plan.id}
                className={`price-card ${plan.popular ? 'is-popular' : ''} ${isSelected ? 'is-selected' : ''}`}
              >
                <div className="price-card__top">
                  <span className="price-card__cat">{currentTab.label}</span>
                  {plan.popular && (
                    <span className="price-card__badge">
                      <Sparkles size={12} aria-hidden="true" /> Popular Plan
                    </span>
                  )}
                </div>

                <div className="price-card__speed">
                  <strong>{plan.speed}</strong>
                  <span>{plan.unit}</span>
                </div>

                <div className="price-card__pricing">
                  {currentTab.isPromo && plan.normal ? (
                    <div className="price-card__compare">
                      <span className="price-card__normal" aria-label={`Harga normal ${plan.normal}`}>
                        {plan.normal}
                      </span>
                      {plan.savings && <span className="price-card__save">{plan.savings}</span>}
                    </div>
                  ) : (
                    <span className="price-card__normal-label">Tarif normal</span>
                  )}
                  <div className="price-card__promo">
                    <strong>{plan.price}</strong>
                    <span>{currentTab.isPromo ? '/ bulan (promo)' : '/ bulan'}</span>
                  </div>
                </div>

                <ul className="price-card__features">
                  {currentTab.features.map((feat) => (
                    <li key={feat}>
                      <Check size={16} strokeWidth={2.4} aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`btn price-card__btn ${plan.popular || isSelected ? 'btn--primary' : 'price-card__btn--outline'}`}
                  onClick={() => handleChoosePlan(plan)}
                >
                  Pilih Paket <ArrowUpRight size={17} />
                </a>
              </article>
            );
          })}
        </div>

        <div className="pricing__footer pricing__enter">
          <div className="pricing__fee">
            <div className="pricing__fee-head">
              <Wrench size={20} aria-hidden="true" />
              <span>{installationFee.title}</span>
            </div>
            <div className="pricing__fee-prices">
              <span className="pricing__fee-normal" aria-label={`Biaya pemasangan normal ${installationFee.normal}`}>
                Normal {installationFee.normal}
              </span>
              <strong className="pricing__fee-promo">{installationFee.promo}</strong>
            </div>
            <p>{installationFee.note}</p>
          </div>

          <div className="pricing__notes">
            <h3>Catatan Penting</h3>
            <ul>
              {pricingNotes.map((note) => (
                <li key={note}>
                  <Info size={15} aria-hidden="true" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
            <p className="pricing__source">
              Sumber referensi harga: <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer">{SOURCE_URL}</a>. Harga, promo, dan ketersediaan perlu dikonfirmasi kembali sebelum pendaftaran.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
