import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { doctorAPI, serviceAPI } from '../../services/api';

// Dummy Data for fallback
const dummyServices = [
    { serviceId: 1, name: 'Pemeriksaan Umum', description: 'Konsultasi kesehatan menyeluruh dengan dokter umum berpengalaman.', price: 150000 },
    { serviceId: 2, name: 'Pemeriksaan Gigi', description: 'Perawatan gigi dan mulut lengkap mulai dari pembersihan hingga penambalan.', price: 250000 },
    { serviceId: 3, name: 'Imunisasi Anak', description: 'Lindungi buah hati Anda dengan berbagai pilihan vaksin lengkap.', price: 300000 },
];

const dummyDoctors = [
    { doctorId: 1, name: 'dr. Andi Wijaya', specialization: 'Dokter Umum', photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=300&q=80' },
    { doctorId: 2, name: 'dr. Siti Aminah', specialization: 'Dokter Gigi', photo: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=300&q=80' },
    { doctorId: 3, name: 'dr. Budi Santoso', specialization: 'Spesialis Anak', photo: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=300&q=80' },
];

const Home = () => {
    const [doctors, setDoctors] = useState([]);
    const [services, setServices] = useState([]);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const [doctorRes, serviceRes] = await Promise.all([
                doctorAPI.getAll(),
                serviceAPI.getAll()
            ]);

            // Use API data if available, otherwise use dummy
            const activeDoctors = doctorRes.data ? doctorRes.data.filter(d => d.isActive) : [];
            const activeServices = serviceRes.data ? serviceRes.data.filter(s => s.isActive) : [];

            setDoctors(activeDoctors.length > 0 ? activeDoctors.slice(0, 4) : dummyDoctors);
            setServices(activeServices.length > 0 ? activeServices.slice(0, 3) : dummyServices);
        } catch (error) {
            console.error('Error loading data, using fallback:', error);
            setDoctors(dummyDoctors);
            setServices(dummyServices);
        }
    };

    // Helper to get icon for services based on index or name (simplified)
    const getServiceIcon = (index) => {
        const icons = ['stethoscope', 'monitor_heart', 'dentistry'];
        return icons[index % icons.length];
    };

    return (
        <main className="flex flex-col w-full">
            {/* Hero Section */}
            <section className="relative bg-white pt-10 pb-16 px-4 md:px-10 lg:px-40 flex justify-center">
                <div className="w-full max-w-[1200px] grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="flex flex-col gap-6 text-left order-2 lg:order-1">
                        <div className="flex flex-col gap-4">
                            <span className="text-primary font-bold tracking-wide uppercase text-sm">Terpercaya & Profesional</span>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight text-text-main">
                                Layanan Kesehatan <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-600">Modern & Humanis</span>
                            </h1>
                            <p className="text-text-muted text-lg leading-relaxed max-w-[500px]">
                                Perawatan medis terpercaya dengan fasilitas lengkap dan teknologi terkini untuk kesehatan Anda dan keluarga. Kami hadir untuk melayani dengan hati.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-4 pt-2">
                            <Link to="/booking" className="h-12 px-8 rounded-xl bg-primary hover:bg-primary-dark text-text-main font-bold text-base transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center">
                                Buat Janji Temu
                            </Link>
                            <Link to="/services" className="h-12 px-8 rounded-xl bg-background-light border border-slate-200 hover:bg-slate-100 text-text-main font-bold text-base transition-all flex items-center justify-center">
                                Lihat Layanan
                            </Link>
                        </div>
                        {/* Trust Indicators / Stats */}
                        <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-slate-100">
                            <div>
                                <p className="text-2xl md:text-3xl font-bold text-text-main">24/7</p>
                                <p className="text-sm text-text-muted font-medium">Layanan Darurat</p>
                            </div>
                            <div>
                                <p className="text-2xl md:text-3xl font-bold text-text-main">15+</p>
                                <p className="text-sm text-text-muted font-medium">Dokter Spesialis</p>
                            </div>
                            <div>
                                <p className="text-2xl md:text-3xl font-bold text-text-main">10k+</p>
                                <p className="text-sm text-text-muted font-medium">Pasien Puas</p>
                            </div>
                        </div>
                    </div>
                    <div className="relative order-1 lg:order-2">
                        <div
                            className="w-full aspect-[4/3] rounded-2xl bg-cover bg-center shadow-2xl overflow-hidden"
                            style={{ backgroundImage: "url('/images/hero_banner.png')" }}
                        >
                        </div>
                        {/* Floating Badge */}
                        <div className="absolute -bottom-6 -left-6 hidden md:flex bg-white p-4 rounded-xl shadow-xl items-center gap-3 border border-slate-100 max-w-[240px]">
                            <div className="bg-primary/20 p-2 rounded-full text-primary">
                                <span className="material-symbols-outlined">verified_user</span>
                            </div>
                            <div>
                                <p className="font-bold text-sm">Terakreditasi A</p>
                                <p className="text-xs text-text-muted">Standar Medis Nasional</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Key Benefits Section */}
            <section className="py-20 bg-background-light px-4 md:px-10 lg:px-40 flex justify-center">
                <div className="w-full max-w-[1200px] flex flex-col gap-12">
                    <div className="text-center max-w-[700px] mx-auto">
                        <h2 className="text-3xl font-bold text-text-main mb-4">Kenapa Memilih Klinik Sehat?</h2>
                        <p className="text-text-muted">Kami berkomitmen memberikan pengalaman medis terbaik dengan fokus pada kenyamanan dan kesembuhan pasien.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {/* Feature 1 */}
                        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-soft hover:shadow-lg transition-shadow group">
                            <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-text-main transition-colors">
                                <span className="material-symbols-outlined">award_star</span>
                            </div>
                            <h3 className="text-lg font-bold text-text-main mb-2">Pelayanan Terbaik</h3>
                            <p className="text-sm text-text-muted leading-relaxed">Staf medis ramah dan profesional siap melayani Anda dengan sepenuh hati.</p>
                        </div>
                        {/* Feature 2 */}
                        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-soft hover:shadow-lg transition-shadow group">
                            <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-text-main transition-colors">
                                <span className="material-symbols-outlined">calendar_month</span>
                            </div>
                            <h3 className="text-lg font-bold text-text-main mb-2">Booking Mudah</h3>
                            <p className="text-sm text-text-muted leading-relaxed">Sistem reservasi online yang cepat, efisien, dan tanpa antri lama.</p>
                        </div>
                        {/* Feature 3 */}
                        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-soft hover:shadow-lg transition-shadow group">
                            <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-text-main transition-colors">
                                <span className="material-symbols-outlined">medical_services</span>
                            </div>
                            <h3 className="text-lg font-bold text-text-main mb-2">Fasilitas Lengkap</h3>
                            <p className="text-sm text-text-muted leading-relaxed">Peralatan medis modern untuk diagnosis yang akurat dan cepat.</p>
                        </div>
                        {/* Feature 4 */}
                        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-soft hover:shadow-lg transition-shadow group">
                            <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-text-main transition-colors">
                                <span className="material-symbols-outlined">emergency_home</span>
                            </div>
                            <h3 className="text-lg font-bold text-text-main mb-2">Layanan 24/7</h3>
                            <p className="text-sm text-text-muted leading-relaxed">Siap menangani kebutuhan medis darurat kapan saja, siang atau malam.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="py-20 bg-white px-4 md:px-10 lg:px-40 flex justify-center" id="services">
                <div className="w-full max-w-[1200px] flex flex-col gap-12">
                    <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-slate-100 pb-6">
                        <div>
                            <h2 className="text-3xl font-bold text-text-main mb-2">Solusi Kesehatan Utama</h2>
                            <p className="text-text-muted max-w-lg">Pilihan paket layanan kesehatan yang dirancang khusus untuk kebutuhan Anda.</p>
                        </div>
                        <Link to="/services" className="text-primary font-bold hover:underline flex items-center gap-1">
                            Lihat Semua Layanan <span className="material-symbols-outlined text-sm">arrow_forward</span>
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <div key={index} className="group flex flex-col bg-background-light rounded-2xl overflow-hidden hover:shadow-xl transition-all border border-slate-100 relative">
                                {index === 1 && (
                                    <div className="absolute top-0 right-0 bg-primary text-text-main text-xs font-bold px-3 py-1 rounded-bl-xl">Populer</div>
                                )}
                                <div className="p-8 flex flex-col flex-1 gap-4">
                                    <div className="w-14 h-14 rounded-full bg-white text-cyan-600 shadow-sm flex items-center justify-center">
                                        <span className="material-symbols-outlined text-3xl">{getServiceIcon(index)}</span>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <h3 className="text-xl font-bold text-text-main">{service.name}</h3>
                                        <p className="text-text-muted text-sm leading-relaxed">
                                            {service.description && service.description.length > 80
                                                ? service.description.substring(0, 80) + '...'
                                                : service.description}
                                        </p>
                                    </div>
                                    <div className="mt-auto pt-4 flex items-center justify-between">
                                        <div>
                                            <p className="text-xs text-text-muted uppercase font-semibold">Mulai dari</p>
                                            <p className="text-lg font-bold text-cyan-700">Rp {service.price.toLocaleString('id-ID')}</p>
                                        </div>
                                        <Link to="/booking" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-primary hover:border-primary transition-colors">
                                            <span className="material-symbols-outlined text-text-main">add</span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Doctors Section */}
            <section className="py-20 bg-background-light px-4 md:px-10 lg:px-40 flex justify-center" id="doctors">
                <div className="w-full max-w-[1200px] flex flex-col gap-12">
                    <div className="text-center max-w-[700px] mx-auto">
                        <h2 className="text-3xl font-bold text-text-main mb-4">Bertemu dengan Tim Spesialis Kami</h2>
                        <p className="text-text-muted">Dokter-dokter berpengalaman yang siap memberikan perawatan terbaik untuk Anda.</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {doctors.map((doctor, index) => (
                            <div key={index} className="bg-white p-4 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
                                <div
                                    className="w-32 h-32 rounded-full mb-4 bg-cover bg-center border-4 border-background-light"
                                    style={{ backgroundImage: `url('${doctor.photo || `https://ui-avatars.com/api/?name=${doctor.name}&background=random`}')` }}
                                >
                                </div>
                                <h3 className="text-lg font-bold text-text-main">{doctor.name}</h3>
                                <p className="text-sm text-primary font-medium mb-3">{doctor.specialization}</p>
                                <Link to="/booking" state={{ doctor }} className="text-sm text-text-muted border border-slate-200 rounded-full px-4 py-1 hover:bg-slate-50 transition-colors">
                                    Lihat Profil
                                </Link>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-center mt-4">
                        <Link to="/doctors" className="flex items-center gap-2 text-text-main font-bold hover:text-primary transition-colors">
                            Lihat Semua Dokter <span className="material-symbols-outlined">arrow_forward</span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4 md:px-10 lg:px-40 flex justify-center bg-white">
                <div className="w-full max-w-[1200px] relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#13ecc8] to-[#0e8f7a] shadow-2xl">
                    {/* Abstract pattern overlay */}
                    <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white to-transparent"></div>
                    <div className="relative z-10 px-8 py-16 md:p-20 flex flex-col items-center text-center gap-8">
                        <h2 className="text-3xl md:text-5xl font-black text-[#10221f] leading-tight max-w-[800px]">
                            Siap untuk Berkonsultasi?
                        </h2>
                        <p className="text-[#10221f]/80 text-lg max-w-[600px] font-medium">
                            Jangan tunda kesehatan Anda. Jadwalkan pertemuan dengan dokter spesialis kami hari ini juga.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 mt-2">
                            <Link to="/booking" className="h-14 px-8 rounded-xl bg-[#10221f] text-white font-bold text-lg hover:bg-[#1a3632] transition-colors shadow-lg flex items-center justify-center">
                                Booking Sekarang
                            </Link>
                            <Link to="/contact" className="h-14 px-8 rounded-xl bg-white/20 backdrop-blur-sm border border-[#10221f]/10 text-[#10221f] font-bold text-lg hover:bg-white/30 transition-colors flex items-center justify-center">
                                Hubungi Kami
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Home;
