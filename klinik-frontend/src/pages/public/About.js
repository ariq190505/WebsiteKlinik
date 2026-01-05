import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
    return (
        <div className="bg-background-light dark:bg-background-dark text-text-main dark:text-gray-100 font-display transition-colors duration-200">
            {/* 1. About Intro Section */}
            <section className="relative pt-20 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary/10 to-transparent">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-4xl md:text-5xl font-black text-text-main dark:text-white mb-4 tracking-tight">
                        Tentang Klinik Sehat
                    </h1>
                    <p className="text-xl text-text-muted dark:text-gray-300 font-medium">
                        Mitra kesehatan terpercaya untuk Anda dan keluarga.
                    </p>
                </div>
            </section>

            {/* 2. Clinic Overview Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
                        <div
                            className="absolute inset-0 bg-cover bg-center"
                            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')" }}
                            aria-label="Clinic Interior"
                        ></div>
                        <div className="absolute inset-0 bg-primary/10"></div>
                    </div>
                    <div className="flex flex-col gap-6">
                        <h2 className="text-3xl font-bold text-text-main dark:text-white">
                            Melayani Sepenuh Hati Sejak 2010
                        </h2>
                        <div className="space-y-4 text-text-muted dark:text-gray-400 text-lg leading-relaxed">
                            <p>
                                <strong>Klinik Sehat</strong> hadir dengan komitmen untuk memberikan akses layanan kesehatan yang berkualitas, nyaman, dan terjangkau bagi masyarakat.
                            </p>
                            <p>
                                Kami percaya bahwa kesehatan adalah aset berharga. Oleh karena itu, kami menggabungkan tenaga medis profesional, teknologi modern, dan pendekatan yang humanis untuk memastikan setiap pasien merasa aman dan diprioritaskan.
                            </p>
                        </div>
                        <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {[
                                'Tenaga Medis Profesional',
                                'Fasilitas Modern & Higienis',
                                'Pelayanan Berbasis Pasien',
                                'Layanan Darurat 24 Jam'
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-center gap-2">
                                    <span className="material-symbols-outlined text-primary">check_circle</span>
                                    <span className="font-medium text-text-main dark:text-gray-200">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Vision & Mission Section */}
            <section className="bg-white dark:bg-surface-dark py-20 border-y border-slate-100 dark:border-gray-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                        {/* Visi */}
                        <div className="bg-background-light dark:bg-[#152826] p-8 md:p-10 rounded-2xl border border-primary/20 shadow-sm relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <span className="material-symbols-outlined text-9xl text-primary">visibility</span>
                            </div>
                            <h3 className="text-2xl font-bold text-primary mb-4 relative z-10">Visi Kami</h3>
                            <blockquote className="text-xl md:text-2xl font-serif italic text-text-main dark:text-gray-200 relative z-10 leading-relaxed">
                                "Menjadi klinik kesehatan terpercaya dan terdepan dalam memberikan pelayanan kesehatan berkualitas yang terjangkau bagi seluruh lapisan masyarakat."
                            </blockquote>
                        </div>

                        {/* Misi */}
                        <div className="bg-background-light dark:bg-[#152826] p-8 md:p-10 rounded-2xl border border-primary/20 shadow-sm relative">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <span className="material-symbols-outlined text-9xl text-primary">flag</span>
                            </div>
                            <h3 className="text-2xl font-bold text-primary mb-6 relative z-10">Misi Kami</h3>
                            <ul className="space-y-4 relative z-10">
                                {[
                                    'Memberikan pelayanan kesehatan yang profesional, ramah, dan berkualitas.',
                                    'Menyediakan fasilitas medis yang modern, lengkap, dan higienis.',
                                    'Meningkatkan kualitas hidup melalui edukasi kesehatan berkelanjutan.',
                                    'Mengutamakan kepuasan, keselamatan, dan kenyamanan pasien.'
                                ].map((misi, idx) => (
                                    <li key={idx} className="flex items-start gap-3">
                                        <span className="material-symbols-outlined text-primary shrink-0 mt-0.5 sm:mt-0">arrow_right_alt</span>
                                        <span className="text-lg text-text-main dark:text-gray-300">{misi}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. Core Values Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="text-primary font-bold tracking-wider uppercase text-sm">Nilai-Nilai Kami</span>
                    <h2 className="text-3xl md:text-4xl font-black text-text-main dark:text-white mt-2">
                        Fondasi Pelayanan Kami
                    </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { icon: 'favorite', title: 'Peduli', desc: 'Kami peduli dengan kesehatan dan kesejahteraan setiap pasien seperti keluarga sendiri.' },
                        { icon: 'groups', title: 'Profesional', desc: 'Tim medis yang kompeten, bersertifikasi, dan berpengalaman di bidangnya.' },
                        { icon: 'verified', title: 'Berkualitas', desc: 'Standar layanan kesehatan tinggi demi keselamatan dan kesembuhan pasien.' },
                        { icon: 'handshake', title: 'Terpercaya', desc: 'Telah dipercaya oleh ribuan keluarga sebagai mitra kesehatan utama.' }
                    ].map((val, idx) => (
                        <div key={idx} className="group p-6 bg-white dark:bg-surface-dark rounded-xl border border-slate-100 dark:border-gray-800 shadow-soft hover:shadow-lg transition-all hover:-translate-y-1">
                            <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                                <span className="material-symbols-outlined text-3xl">{val.icon}</span>
                            </div>
                            <h3 className="text-xl font-bold text-text-main dark:text-white mb-3">{val.title}</h3>
                            <p className="text-text-muted dark:text-gray-400 leading-relaxed">
                                {val.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* 5. Why Choose Us Section */}
            <section className="bg-background-light dark:bg-[#152826] py-16">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-white dark:bg-surface-dark rounded-2xl p-8 md:p-12 shadow-lg border border-slate-100 dark:border-gray-700 flex flex-col md:flex-row items-center gap-12">
                        <div className="flex-1">
                            <h2 className="text-3xl font-bold text-text-main dark:text-white mb-6">
                                Mengapa Memilih Klinik Sehat?
                            </h2>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {[
                                    'Tenaga Medis Berpengalaman',
                                    'Pelayanan Ramah & Humanis',
                                    'Fasilitas Lengkap & Bersih',
                                    'Sistem Booking Mudah',
                                    'Harga Transparan',
                                    'Lokasi Strategis'
                                ].map((item, idx) => (
                                    <li key={idx} className="flex items-center gap-3">
                                        <div className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0">
                                            <span className="material-symbols-outlined text-sm">check</span>
                                        </div>
                                        <span className="font-medium text-text-main dark:text-gray-300">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="w-full md:w-1/3 flex justify-center">
                            <div className="w-40 h-40 bg-primary/10 rounded-full flex items-center justify-center text-primary relative">
                                <div className="absolute inset-0 border-4 border-dashed border-primary/30 rounded-full animate-spin-slow"></div>
                                <span className="material-symbols-outlined text-7xl">thumb_up</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 6. Middle Call-to-Action Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 text-center">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-3xl font-bold text-text-main dark:text-white mb-4">
                        Komitmen Kami untuk Kesehatan Anda
                    </h2>
                    <p className="text-lg text-text-muted dark:text-gray-400 mb-8 max-w-2xl mx-auto">
                        Kami percaya bahwa pelayanan kesehatan yang baik dimulai dari kepercayaan dan ketulusan.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Link
                            to="/services"
                            className="inline-flex items-center justify-center h-12 px-8 rounded-xl bg-primary hover:bg-primary-dark text-text-main font-bold transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
                        >
                            Lihat Layanan Kami
                        </Link>
                        <Link
                            to="/contact"
                            className="inline-flex items-center justify-center h-12 px-8 rounded-xl border border-slate-300 dark:border-gray-600 hover:bg-slate-50 dark:hover:bg-gray-800 text-text-main dark:text-white font-medium transition-all"
                        >
                            Hubungi Kami
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
