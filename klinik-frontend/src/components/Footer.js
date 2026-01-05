import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-100 pt-16 pb-8">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3 text-text-main">
              <div className="text-primary">
                <span className="material-symbols-outlined text-4xl">local_hospital</span>
              </div>
              <h2 className="text-xl font-bold">Klinik Sehat</h2>
            </div>
            <p className="text-text-muted leading-relaxed">
              Mitra kesehatan terpercaya keluarga Anda dengan pelayanan modern, fasilitas lengkap, dan tenaga medis profesional.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-text-main hover:bg-primary transition-colors">
                <span className="font-bold text-sm">fb</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-text-main hover:bg-primary transition-colors">
                <span className="font-bold text-sm">ig</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-text-main hover:bg-primary transition-colors">
                <span className="font-bold text-sm">tw</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h3 className="font-bold text-text-main text-lg">Menu Cepat</h3>
            <ul className="flex flex-col gap-3 text-text-muted">
              <li><Link to="/" className="hover:text-primary transition-colors">Beranda</Link></li>
              <li><Link to="/about" className="hover:text-primary transition-colors">Tentang Kami</Link></li>
              <li><Link to="/services" className="hover:text-primary transition-colors">Layanan Medis</Link></li>
              <li><Link to="/doctors" className="hover:text-primary transition-colors">Jadwal Dokter</Link></li>
              <li><Link to="#" className="hover:text-primary transition-colors">Artikel Kesehatan</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="flex flex-col gap-4">
            <h3 className="font-bold text-text-main text-lg">Layanan</h3>
            <ul className="flex flex-col gap-3 text-text-muted">
              <li><Link to="/services" className="hover:text-primary transition-colors">Umum & Spesialis</Link></li>
              <li><Link to="/services" className="hover:text-primary transition-colors">Gigi & Mulut</Link></li>
              <li><Link to="/services" className="hover:text-primary transition-colors">Ibu & Anak</Link></li>
              <li><Link to="/services" className="hover:text-primary transition-colors">Laboratorium</Link></li>
              <li><Link to="/services" className="hover:text-primary transition-colors">Medical Check Up</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <h3 className="font-bold text-text-main text-lg">Kontak</h3>
            <ul className="flex flex-col gap-4 text-text-muted">
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary mt-1">location_on</span>
                <span>Jl. Kesehatan No. 123, Jakarta Selatan, Indonesia 12345</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">call</span>
                <span>(021) 555-0123</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">mail</span>
                <span>info@kliniksehat.id</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-text-muted">
          <p>© {new Date().getFullYear()} Klinik Sehat. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-text-main">Privacy Policy</a>
            <a href="#" className="hover:text-text-main">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;