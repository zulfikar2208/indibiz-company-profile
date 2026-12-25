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
            <a href={SOURCE_URL} className="btn btn--primary" target="_blank" rel="noopener noreferrer">
              Daftar Indibiz Sekarang <ArrowUpRight size={18} />
            </a>
          </div>
          <ul className="contact__info">
            <li>
              <ExternalLink size={20} />
              <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer">daftarindihome.co.id/indibiz-telkom/</a>
            </li>
            <li><Phone size={20} /> 021-572731 (sumber referensi)</li>
            <li><MapPin size={20} /> Jl. Bendungan Jatiluhur No. 17 Lt. 2, Bendungan Hilir, Jakarta Pusat 10210</li>
          </ul>
        </div>
        <form className="form reveal" onSubmit={submit} onChange={() => setSent(false)}>
          <label>Nama<input name="name" required autoComplete="name" /></label>
          <label>Nama bisnis<input name="company" autoComplete="organization" /></label>
          <label>Email<input type="email" name="email" required autoComplete="email" /></label>
          <label>Pilihan paket
            <select name="service" value={service} onChange={(e) => setService(e.target.value)}>
              {packageOptions.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
            </select>
          </label>
          <label className="form__full">Alamat lokasi &amp; kebutuhan Anda<textarea name="message" rows="4" required /></label>
          <button className="btn btn--primary" type="submit">Kirim pesan <ArrowUpRight size={18} /></button>
          <p className="form__full form__status" role="status">
            {sent && 'Formulir belum terhubung ke backend. Gunakan tombol "Daftar Indibiz Sekarang" untuk mendaftar langsung di halaman sumber referensi.'}
          </p>
        </form>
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
