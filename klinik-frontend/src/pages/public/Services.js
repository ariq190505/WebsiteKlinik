import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { serviceAPI } from '../../services/api';

// Dummy Data Fallback
const dummyServices = [
    { serviceId: 1, name: 'Pemeriksaan Umum', description: 'Konsultasi kesehatan menyeluruh dengan dokter umum berpengalaman.', price: 150000, isActive: true },
    { serviceId: 2, name: 'Pemeriksaan Gigi', description: 'Perawatan gigi dan mulut lengkap mulai dari pembersihan hingga penambalan.', price: 250000, isActive: true },
    { serviceId: 3, name: 'Imunisasi Anak', description: 'Lindungi buah hati Anda dengan berbagai pilihan vaksin lengkap.', price: 300000, isActive: true },
    { serviceId: 4, name: 'Cek Laboratorium Lengkap', description: 'Pemeriksaan darah lengkap, kolesterol, gula darah, dan asam urat.', price: 450000, isActive: true },
    { serviceId: 5, name: 'Fisioterapi', description: 'Terapi pemulihan fungsi gerak tubuh pasca cedera atau stroke.', price: 200000, isActive: true },
    { serviceId: 6, name: 'Konsultasi Gizi', description: 'Program diet sehat dan pengaturan pola makan sesuai kondisi medis.', price: 150000, isActive: true },
];

const Services = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadServices();
    }, []);

    const loadServices = async () => {
        try {
            const response = await serviceAPI.getAll();
            const activeServices = response.data ? response.data.filter(s => s.isActive) : [];
            setServices(activeServices.length > 0 ? activeServices : dummyServices);
            setLoading(false);
        } catch (error) {
            console.error('Error loading services:', error);
            setServices(dummyServices); // Use fallback data
            setLoading(false);
        }
    };

    const getServiceIcon = (index) => {
        const icons = ['stethoscope', 'dentistry', 'child_care', 'biotech', 'emergency', 'medication'];
        return icons[index % icons.length];
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[50vh]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
        );
    }

    return (
        <div className="bg-background-light dark:bg-background-dark text-text-main dark:text-gray-100 font-display transition-colors duration-200">
            {/* Page Header */}
            <header className="relative pt-16 pb-12 px-4 sm:px-6 lg:px-8 text-center max-w-4xl mx-auto">
                <h1 className="text-4xl md:text-5xl font-black text-text-main dark:text-white tracking-tight mb-4">
                    Layanan Kesehatan Kami
                </h1>
                <p className="text-lg md:text-xl text-text-muted dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
                    Solusi kesehatan terpadu untuk Anda dan keluarga dengan pelayanan profesional, modern, dan sepenuh hati.
                </p>
            </header>

            {/* Services Grid */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, index) => (
                        <div key={service.serviceId} className="group flex flex-col gap-4 p-6 rounded-xl border border-[#cfe7e5] dark:border-gray-700 bg-surface-light dark:bg-surface-dark hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary-dark dark:text-primary group-hover:bg-primary group-hover:text-text-main transition-colors">
                                <span className="material-symbols-outlined text-2xl">{getServiceIcon(index)}</span>
                            </div>
                            <div className="flex flex-col gap-2 flex-grow">
                                <h3 className="text-xl font-bold text-text-main dark:text-white">{service.name}</h3>
                                <p className="text-sm text-text-muted dark:text-gray-400 leading-relaxed">
                                    {service.description}
                                </p>
                            </div>
                            <div className="mt-auto pt-2 flex justify-between items-center text-sm font-semibold">
                                <span className="text-primary-dark dark:text-primary">
                                    Rp {service.price.toLocaleString('id-ID')}
                                </span>
                                <Link to="/booking" className="text-text-muted hover:text-primary transition-colors flex items-center gap-1">
                                    Book Now <span className="material-symbols-outlined text-sm">arrow_forward</span>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Featured Service Highlight */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="bg-surface-light dark:bg-surface-dark rounded-2xl overflow-hidden shadow-sm border border-[#cfe7e5] dark:border-gray-700">
                    <div className="flex flex-col lg:flex-row">
                        {/* Image Side */}
                        <div className="w-full lg:w-1/2 h-64 lg:h-auto relative">
                            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA1r7bStzoXS5ZtMeX2L9CQWEBulndtaIBDCMV2veDGtIWTHGRZavddxlTfUlAE2HvHX7-og8rc6IQRcLPgNxWaGPKW50vITeM9yOfeiwceRYPhpxPbOD-PaVbh6N9wc7rtymOwqNVvKF6nQgV0u8ks9L4OgL_sk9KoGcHpmQ13wTj3Vf5vTAnxJkJXuy7tpp1iyAPtNB5dtSPE3mcnjIWgKEccUmNlJUkrKYPKgkUulVFjG5nvV-6rvWzD17jeW8rBJmzr2IC4JUo')" }}>
                            </div>
                        </div>
                        {/* Content Side */}
                        <div className="w-full lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center gap-6">
                            <div className="inline-flex w-fit items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-text-main dark:text-primary">
                                ⭐ Layanan Unggulan
                            </div>
                            <div className="flex flex-col gap-4">
                                <h2 className="text-3xl lg:text-4xl font-black text-text-main dark:text-white leading-tight">
                                    Paket Medical Check-Up Lengkap
                                </h2>
                                <p className="text-text-muted dark:text-gray-300 text-lg leading-relaxed">
                                    Deteksi dini masalah kesehatan dengan paket pemeriksaan menyeluruh kami. Mulai dari tes darah lengkap, rekam jantung, rontgen, hingga konsultasi spesialis dengan harga terjangkau.
                                </p>
                            </div>
                            <div className="flex flex-wrap gap-4 pt-2">
                                <Link to="/booking" className="flex items-center justify-center rounded-lg bg-primary hover:bg-primary-dark h-12 px-6 text-text-main font-bold transition-all shadow-sm">
                                    Lihat Detail Paket
                                </Link>
                                <button className="flex items-center justify-center rounded-lg border border-[#cfe7e5] dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800 h-12 px-6 text-text-main dark:text-white font-medium transition-all">
                                    Download Brosur
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Process Timeline */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-white dark:bg-[#152826] rounded-xl my-8 border border-[#e7f3f2] dark:border-gray-800">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-text-main dark:text-white mb-3">Alur Pelayanan Kami</h2>
                    <p className="text-text-muted dark:text-gray-400">Proses yang mudah dan cepat untuk kenyamanan Anda</p>
                </div>
                <div className="relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 dark:bg-gray-700 -translate-y-1/2 z-0"></div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
                        {[
                            { icon: 'app_registration', title: '1. Daftar Online', desc: 'Registrasi via web atau aplikasi hanya 5 menit.' },
                            { icon: 'medical_services', title: '2. Pemeriksaan', desc: 'Pemeriksaan oleh dokter dan perawat profesional.' },
                            { icon: 'healing', title: '3. Tindakan', desc: 'Tindakan medis sesuai diagnosa jika diperlukan.' },
                            { icon: 'prescriptions', title: '4. Obat & Pulih', desc: 'Pengambilan obat cepat dan pemantauan pemulihan.' }
                        ].map((step, idx) => (
                            <div key={idx} className="flex flex-col items-center text-center bg-white dark:bg-[#152826] p-4">
                                <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-text-main shadow-lg mb-4 ring-8 ring-white dark:ring-[#152826]">
                                    <span className="material-symbols-outlined text-3xl">{step.icon}</span>
                                </div>
                                <h3 className="text-lg font-bold text-text-main dark:text-white mb-1">{step.title}</h3>
                                <p className="text-sm text-text-muted dark:text-gray-400">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Trust & Values */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { icon: 'diversity_1', title: 'Dokter Berpengalaman', desc: 'Tim medis kami terdiri dari spesialis senior dengan pengalaman bertahun-tahun.' },
                        { icon: 'science', title: 'Teknologi Modern', desc: 'Peralatan medis terkini untuk diagnosa yang lebih akurat dan prosedur yang lebih aman.' },
                        { icon: 'payments', title: 'Biaya Terjangkau', desc: 'Layanan kesehatan berkualitas dengan harga yang transparan dan terjangkau.' }
                    ].map((val, idx) => (
                        <div key={idx} className="flex items-start gap-4">
                            <div className="bg-primary/10 p-3 rounded-lg text-primary-dark dark:text-primary">
                                <span className="material-symbols-outlined text-3xl">{val.icon}</span>
                            </div>
                            <div>
                                <h4 className="text-lg font-bold text-text-main dark:text-white mb-2">{val.title}</h4>
                                <p className="text-sm text-text-muted dark:text-gray-400 leading-relaxed">{val.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="px-4 sm:px-6 lg:px-8 py-16">
                <div className="max-w-7xl mx-auto bg-text-main dark:bg-primary/10 rounded-2xl overflow-hidden relative">
                    {/* Abstract pattern placeholder - using simple styling instead of class */}
                    <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between p-8 md:p-16 gap-8">
                        <div className="flex flex-col gap-4 max-w-2xl">
                            <h2 className="text-3xl md:text-4xl font-black text-white dark:text-white leading-tight">
                                Siap untuk berkonsultasi dengan ahli kami?
                            </h2>
                            <p className="text-gray-300 dark:text-gray-300 text-lg">
                                Jangan tunda kesehatan Anda. Jadwalkan pertemuan dengan dokter spesialis kami hari ini.
                            </p>
                        </div>
                        <div className="shrink-0">
                            <Link to="/booking" className="bg-primary hover:bg-primary-dark text-text-main font-bold py-4 px-8 rounded-xl text-lg transition-transform hover:scale-105 shadow-xl flex items-center justify-center">
                                Buat Janji Sekarang
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Services;
