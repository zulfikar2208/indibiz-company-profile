import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { solutionShowcase } from '../data/content';
import businessImg from '../assets/card-business-internet.jpg';
import dedicatedImg from '../assets/card-dedicated-internet.jpg';
import wifiImg from '../assets/card-managed-wifi.jpg';
import infrastructureImg from '../assets/card-network-infrastructure.jpg';
import connectivityImg from '../assets/card-digital-connectivity.jpg';

gsap.registerPlugin(ScrollTrigger);

const cardImages = {
  business: businessImg,
  dedicated: dedicatedImg,
  wifi: wifiImg,
  infrastructure: infrastructureImg,
  connectivity: connectivityImg,
};

export default function SolutionsStack() {
  const sectionRef = useRef(null);
  const deckRef = useRef(null);
  const dialogRef = useRef(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (selected && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }, [selected]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop: full sticky stacking deck with smooth progressive scale, translateY, and depth scrim.
      mm.add('(prefers-reduced-motion: no-preference) and (min-width: 901px)', () => {
        const deck = deckRef.current;
        const cards = gsap.utils.toArray('.stack__card', deck);
        if (cards.length < 2) return;

        const totalSteps = cards.length - 1;

        const tl = gsap.timeline({
          defaults: { ease: 'none', force3D: true },
          scrollTrigger: {
            trigger: deck,
            start: 'top 14%',
            end: 'bottom bottom',
            scrub: 1.2,
            invalidateOnRefresh: true,
          },
        });

        for (let step = 1; step < cards.length; step += 1) {
          const position = step - 1;
          for (let i = 0; i < step; i += 1) {
            const depth = step - i;
            const card = cards[i];
            const scrim = card.querySelector('.stack__scrim');
            tl.to(card, {
              scale: 1 - depth * 0.036,
              y: -depth * 6,
              duration: 1,
            }, position);
            if (scrim) {
              tl.to(scrim, {
                opacity: Math.min(depth * 0.14, 0.46),
                duration: 1,
              }, position);
            }
          }
        }

        // Smooth scrubbed settle/parallax on each visual photo (GPU-composited transform only).
        cards.forEach((card, index) => {
          const img = card.querySelector('.stack__img');
          if (!img) return;
          const startRatio = Math.max(0, (index - 0.6) / totalSteps);
          gsap.fromTo(
            img,
            { scale: 1.08, yPercent: -2 },
            {
              scale: 1,
              yPercent: 2,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: deck,
                start: () => `top+=${startRatio * deck.offsetHeight * 0.85} 85%`,
                end: () => `top+=${Math.min(1, (index + 0.5) / totalSteps) * deck.offsetHeight} 20%`,
                scrub: 1.2,
                invalidateOnRefresh: true,
              },
            },
          );
        });

        // Subtle stagger reveal for text elements when each card enters the viewport.
        cards.forEach((card) => {
          const items = card.querySelectorAll('.stack__reveal');
          gsap.fromTo(
            items,
            { y: 18, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.6,
              stagger: 0.06,
              ease: 'power3.out',
              overwrite: 'auto',
              scrollTrigger: {
                trigger: card,
                start: 'top 84%',
                once: true,
              },
            },
          );
        });
      });

      // Tablet & Mobile: keep full sticky stacking animation with compact scale depth and responsive scrub.
      mm.add('(prefers-reduced-motion: no-preference) and (max-width: 900px)', () => {
        const deck = deckRef.current;
        const cards = gsap.utils.toArray('.stack__card', deck);
        if (cards.length < 2) return;

        const tl = gsap.timeline({
          defaults: { ease: 'none', force3D: true },
          scrollTrigger: {
            trigger: deck,
            start: 'top 10%',
            end: 'bottom bottom',
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });

        for (let step = 1; step < cards.length; step += 1) {
          for (let i = 0; i < step; i += 1) {
            const depth = step - i;
            tl.to(cards[i], { scale: 1 - depth * 0.025, y: -depth * 4, duration: 1 }, step - 1);
            const scrim = cards[i].querySelector('.stack__scrim');
            if (scrim) {
              tl.to(scrim, { opacity: Math.min(depth * 0.12, 0.4), duration: 1 }, step - 1);
            }
          }
        }
      });

      return () => mm.revert();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const close = () => dialogRef.current?.close();

  return (
    <section id="solutions" ref={sectionRef} className="stack" aria-labelledby="solutions-title">
      <div className="wrap">
        <div className="stack__head reveal">
          <div>
            <span className="stack__eyebrow">Portofolio Solusi Indibiz</span>
            <h2 id="solutions-title" className="title">Konektivitas yang Tumbuh Bersama Bisnis.</h2>
          </div>
          <p className="stack__subtitle">
            Gulir ke bawah untuk menelusuri lima solusi konektivitas utama dari internet bisnis hingga ekosistem cabang terintegrasi.
          </p>
        </div>

        <div ref={deckRef} className="stack__deck">
          {solutionShowcase.map((item, index) => (
            <article
              key={item.id}
              className="stack__card"
              style={{
                '--i': index,
                '--card-bg': item.theme.bg,
                '--card-fg': item.theme.fg,
                '--card-muted': item.theme.muted,
                '--card-line': item.theme.line,
                '--card-chip': item.theme.chipBg,
                '--card-dot': item.theme.dot,
              }}
            >
              <div className="stack__scrim" aria-hidden="true" />
              <div className="stack__grid">
                <div className="stack__content">
                  <span className="stack__cat stack__reveal">{item.category}</span>
                  <h3 className="stack__title stack__reveal">{item.title}</h3>
                  <p className="stack__desc stack__reveal">{item.description}</p>
                  <p className="stack__meta stack__reveal">{item.meta}</p>
                  <ul className="stack__tags stack__reveal">
                    {item.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <div className="stack__footer stack__reveal">
                    <button
                      type="button"
                      className="stack__action"
                      onClick={() => setSelected(item)}
                      aria-haspopup="dialog"
                    >
                      Lihat detail solusi
                      <ArrowUpRight size={20} />
                    </button>
                  </div>
                </div>

                <div className="stack__visual">
                  <img
                    className="stack__img"
                    src={cardImages[item.imageKey]}
                    alt={item.imageAlt}
                    loading={index === 0 ? 'eager' : 'lazy'}
                  />
                  <span className="stack__counter" aria-label={`Kartu ${index + 1} dari ${solutionShowcase.length}`}>
                    {index + 1} / {solutionShowcase.length}
                  </span>
                  <div className="stack__widget" aria-hidden="true">
                    <div className="stack__widget-head">
                      <strong>{item.widget.label}</strong>
                      <span className="stack__badge">{item.widget.status}</span>
                    </div>
                    <dl>
                      {item.widget.metrics.map(([k, v]) => (
                        <div key={k}>
                          <dt>{k}</dt>
                          <dd>{v}</dd>
                        </div>
                      ))}
                    </dl>
                    <small>Tampilan ilustrasi</small>
                  </div>
                </div>
              </div>

              <span className="stack__float" aria-hidden="true">
                Lihat detail <ArrowUpRight size={15} />
              </span>
            </article>
          ))}
        </div>

        <p className="stack__note">Informasi mengacu pada sumber referensi daftarindihome.co.id/indibiz-telkom/. Harga, promo, dan ketersediaan paket dapat berubah sesuai wilayah dan kebijakan.</p>
      </div>

      <dialog
        ref={dialogRef}
        className="modal"
        data-lenis-prevent=""
        aria-labelledby="solution-modal-title"
        onClose={() => setSelected(null)}
        onClick={(e) => e.target === dialogRef.current && close()}
      >
        {selected && (
          <div className="modal__body">
            <button type="button" className="modal__close" onClick={close} aria-label="Tutup">
              <X />
            </button>
            <h3 id="solution-modal-title">{selected.category}</h3>
            <p>{selected.description}</p>
            <ul>
              {selected.points.map((p) => (
                <li key={p}>
                  <Check size={18} />
                  {p}
                </li>
              ))}
            </ul>
            <a className="btn btn--primary" href="#contact" onClick={close}>
              Konsultasikan solusi ini
            </a>
          </div>
        )}
      </dialog>
    </section>
  );
}
