import { useEffect, useState } from 'react';
import { ArrowUpRight, ExternalLink, Phone, MapPin } from 'lucide-react';
import { packageOptions, nav, SOURCE_URL } from '../data/content';
import Logo from './Logo.jsx';

export default function Contact({ selectedPackage }) {
  const [sent, setSent] = useState(false);
  const [service, setService] = useState(packageOptions[0]);

  useEffect(() => {
    if (selectedPackage) setService(selectedPackage);
  }, [selectedPackage]);

  // Belum ada backend: arahkan pendaftaran langsung ke sumber referensi resmi melalui tombol CTA di samping.
  const submit = (e) => {
    e.preventDefault();
    setSent(true);
    e.target.reset();
  };

  return (
    <footer id="contact" className="contact">
      <div className="wrap contact__grid">
        <div className="reveal">
          <h2 className="title">Siap Menghubungkan Bisnis Anda dengan Indibiz?</h2>
          <p>Konsultasikan kebutuhan bandwidth dan periksa ketersediaan jaringan untuk lokasi bisnis Anda.</p>
          <div className="actions" style={{ marginTop: 28 }}>
            <a href={"https://wa.me/message/E2HEXC3AWFYAF1"} className="btn btn--primary" target="_blank" rel="noopener noreferrer">
              Daftar Indibiz Sekarang <ArrowUpRight size={18} />
            </a>
          </div>
          <ul className="contact__info">
            <li>
              <ExternalLink size={20} />
              <a href="https://www.instagram.com/indibiz.bandungarea" target="_blank" rel="noopener noreferrer">@indibiz.bandungarea</a>
            </li>
            <li><Phone size={20} /> 085111348611 </li>
            <li><MapPin size={20} /> Jl. Bendungan Jatiluhur No. 17 Lt. 2, Bendungan Hilir, Jakarta Pusat 10210</li>
          </ul>
        </div>
      </div>
      <div className="wrap footer">
        <Logo />
        <nav aria-label="Navigasi footer">{nav.map((n) => <a key={n.id} href={`#${n.id}`}>{n.label}</a>)}</nav>
        <small>© {new Date().getFullYear()} Indibiz. Informasi mengacu pada sumber referensi; harga &amp; promo dapat berubah sesuai wilayah dan kebijakan.</small>
      </div>
      <div className="wordmark" aria-hidden="true">indibiz</div>
    </footer>
  );
}
