import { Check } from 'lucide-react';
import { benefits } from '../data/content';

export default function Partners() {
  const row = (hidden) => (
    <ul aria-hidden={hidden || undefined}>
      {benefits.map((b) => (
        <li key={b}>
          <Check size={22} strokeWidth={2.4} aria-hidden="true" />
          {b}
        </li>
      ))}
    </ul>
  );
  return (
    <section className="partners" aria-labelledby="partners-title">
      <h2 id="partners-title" className="wrap">Keunggulan Indibiz untuk operasional bisnis</h2>
      <div className="marquee"><div className="marquee__track">{row(false)}{row(true)}</div></div>
    </section>
  );
}
