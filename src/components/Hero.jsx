import { ArrowDown, ArrowUpRight, Building2, Store, Briefcase, Globe } from 'lucide-react';

const sites = [
  { icon: Building2, label: 'Kantor', x: 14, y: 22, path: 'M140 110 C 280 110, 330 210, 500 210' },
  { icon: Store, label: 'Toko & UMKM', x: 14, y: 78, path: 'M140 328 C 280 328, 330 210, 500 210' },
  { icon: Globe, label: 'Cloud & Web', x: 86, y: 22, path: 'M860 110 C 720 110, 670 210, 500 210' },
  { icon: Briefcase, label: 'Perusahaan', x: 86, y: 78, path: 'M860 328 C 720 328, 670 210, 500 210' },
];

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="wrap">
        <h1 className="hero__title">
          {'Internet Bisnis untuk Menunjang Perkembangan Bisnis Anda! '.split(' ').map((w, i) => (
            <span className="word" key={i}><span>{w}</span>{' '}</span>
          ))}
        </h1>
        <div className="hero__foot">
          <p>Solusi digital yang didukung dengan konektivitas stabil guna menunjang perkembangan bisnis dari sektor UMKM hingga Corporate dengan kebutuhan skala besar.</p>
          <div className="actions">
            <a href="#packages" className="btn btn--primary">Lihat Paket Internet <ArrowDown size={18} /></a>
            <a href="#contact" className="btn btn--ghost">Konsultasi Sekarang <ArrowUpRight size={18} /></a>
          </div>
        </div>

        <div className="net" role="img" aria-label="Ilustrasi konektivitas internet bisnis Indibiz untuk kantor, toko, UMKM, perusahaan, dan cloud">
          <svg className="net__lines" viewBox="0 0 1000 420" preserveAspectRatio="none">
            {sites.map((s, i) => (
              <g key={s.label}>
                <path className="net__wire" d={s.path} />
                <path className="net__pulse" d={s.path} pathLength="100" style={{ animationDelay: `${i * -0.7}s` }} />
              </g>
            ))}
          </svg>
          {sites.map(({ icon: Icon, label, x, y }) => (
            <div className="node" key={label} style={{ left: `${x}%`, top: `${y}%` }}>
              <Icon size={22} /><span>{label}</span>
            </div>
          ))}
          <div className="panel">
            <div className="panel__head"><strong>Internet Bisnis</strong><span className="live">Fiber Optic</span></div>
            <div className="panel__bars">
              {[42, 58, 49, 70, 62, 84, 66, 90, 74, 95, 80, 88].map((h, i) => (
                <i key={i} style={{ '--h': `${h}%`, animationDelay: `${i * -0.23}s` }} />
              ))}
            </div>
            <dl>
              <div><dt>Rasio</dt><dd>1:1</dd></div>
              <div><dt>Kuota</dt><dd>100% Fiber Optic</dd></div>
            </dl>
            <small>Tampilan ilustrasi</small>
          </div>
        </div>
      </div>
    </section>
  );
}
