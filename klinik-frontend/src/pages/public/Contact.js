import React, { useState } from 'react';
import { toast } from 'react-toastify';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.id]: e.target.value // Note: Template uses id="name", "email" etc. matching state keys
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.name || !formData.email || !formData.message) {
            toast.error('Mohon lengkapi semua field yang wajib diisi');
            return;
        }

        setLoading(true);

        // Simulate sending message
        setTimeout(() => {
            toast.success('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.');
            setFormData({
                name: '',
                email: '',
                phone: '',
                subject: '',
                message: ''
            });
            setLoading(false);
        }, 1000);
    };

    const handleWhatsApp = () => {
        const phoneNumber = '6281234567890'; // Ganti dengan nomor WA klinik
        const message = 'Halo, saya ingin bertanya tentang layanan klinik...';
        window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
    };

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-text-main-light dark:text-text-main-dark min-h-screen flex flex-col">
            {/* Page Heading */}
            <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
                <div className="flex flex-col gap-2">
                    <h1 className="text-4xl md:text-5xl font-black tracking-tight text-text-main-light dark:text-text-main-dark">Hubungi Kami</h1>
                    <p className="text-text-secondary-light dark:text-text-secondary-dark text-lg max-w-2xl">
                        Kami siap membantu kebutuhan kesehatan Anda. Silakan hubungi kami melalui saluran di bawah ini atau kirimkan pesan langsung.
                    </p>
                </div>
            </section>

            {/* Content Grid */}
            <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-16 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left Column: Contact Info Cards */}
                    <div className="lg:col-span-5 flex flex-col gap-4">
                        {/* Phone Card */}
                        <div className="group flex items-center gap-4 bg-surface-light dark:bg-surface-dark p-4 rounded-xl shadow-sm border border-transparent hover:border-primary/20 transition-all">
                            <div className="flex items-center justify-center rounded-lg bg-[#e7f3f1] dark:bg-[#1e3a36] text-[#0d1b19] dark:text-primary shrink-0 size-12 group-hover:bg-primary group-hover:text-[#0d1b19] transition-colors">
                                <span className="material-symbols-outlined">call</span>
                            </div>
                            <div className="flex flex-col justify-center">
                                <p className="text-base font-medium leading-normal">Telepon</p>
                                <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm">(021) 1234-5678</p>
                            </div>
                        </div>
                        {/* WhatsApp Card */}
                        <div className="group flex flex-wrap items-center justify-between gap-4 bg-surface-light dark:bg-surface-dark p-4 rounded-xl shadow-sm border border-transparent hover:border-primary/20 transition-all">
                            <div className="flex items-center gap-4">
                                <div className="flex items-center justify-center rounded-lg bg-[#e7f3f1] dark:bg-[#1e3a36] text-[#0d1b19] dark:text-primary shrink-0 size-12 group-hover:bg-primary group-hover:text-[#0d1b19] transition-colors">
                                    <span className="material-symbols-outlined">chat</span>
                                </div>
                                <div className="flex flex-col justify-center">
                                    <p className="text-base font-medium leading-normal">WhatsApp</p>
                                    <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm">Respon Cepat</p>
                                </div>
                            </div>
                            <button
                                onClick={handleWhatsApp}
                                className="shrink-0 h-9 px-4 bg-[#e7f3f1] dark:bg-[#1e3a36] hover:bg-primary hover:text-[#0d1b19] dark:text-primary dark:hover:text-[#0d1b19] text-sm font-medium rounded-lg transition-colors"
                            >
                                Chat Sekarang
                            </button>
                        </div>
                        {/* Email Card */}
                        <div className="group flex items-center gap-4 bg-surface-light dark:bg-surface-dark p-4 rounded-xl shadow-sm border border-transparent hover:border-primary/20 transition-all">
                            <div className="flex items-center justify-center rounded-lg bg-[#e7f3f1] dark:bg-[#1e3a36] text-[#0d1b19] dark:text-primary shrink-0 size-12 group-hover:bg-primary group-hover:text-[#0d1b19] transition-colors">
                                <span className="material-symbols-outlined">mail</span>
                            </div>
                            <div className="flex flex-col justify-center">
                                <p className="text-base font-medium leading-normal">Email</p>
                                <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm">info@kliniksehat.com</p>
                            </div>
                        </div>
                        {/* Address Card */}
                        <div className="group flex items-center gap-4 bg-surface-light dark:bg-surface-dark p-4 rounded-xl shadow-sm border border-transparent hover:border-primary/20 transition-all">
                            <div className="flex items-center justify-center rounded-lg bg-[#e7f3f1] dark:bg-[#1e3a36] text-[#0d1b19] dark:text-primary shrink-0 size-12 group-hover:bg-primary group-hover:text-[#0d1b19] transition-colors">
                                <span className="material-symbols-outlined">location_on</span>
                            </div>
                            <div className="flex flex-col justify-center">
                                <p className="text-base font-medium leading-normal">Lokasi</p>
                                <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm">Jl. Kesehatan No. 123, Jakarta Selatan</p>
                            </div>
                        </div>
                        {/* Hours Card */}
                        <div className="group flex items-center gap-4 bg-surface-light dark:bg-surface-dark p-4 rounded-xl shadow-sm border border-transparent hover:border-primary/20 transition-all">
                            <div className="flex items-center justify-center rounded-lg bg-[#e7f3f1] dark:bg-[#1e3a36] text-[#0d1b19] dark:text-primary shrink-0 size-12 group-hover:bg-primary group-hover:text-[#0d1b19] transition-colors">
                                <span className="material-symbols-outlined">schedule</span>
                            </div>
                            <div className="flex flex-col justify-center">
                                <p className="text-base font-medium leading-normal">Jam Operasional</p>
                                <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm">Senin - Sabtu, 08:00 - 20:00</p>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Contact Form */}
                    <div className="lg:col-span-7">
                        <div className="bg-surface-light dark:bg-surface-dark rounded-2xl shadow-sm p-6 sm:p-8 h-full">
                            <h3 className="text-2xl font-bold mb-6 text-text-main-light dark:text-text-main-dark">Kirim Pesan</h3>
                            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-medium text-text-main-light dark:text-text-main-dark" htmlFor="name">Nama Lengkap</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                                <span className="material-symbols-outlined text-[20px]">person</span>
                                            </div>
                                            <input
                                                className="block w-full pl-10 rounded-lg border-gray-200 dark:border-gray-700 bg-background-light dark:bg-background-dark focus:border-primary focus:ring-primary dark:text-white sm:text-sm h-11 focus:outline-none"
                                                id="name"
                                                placeholder="Nama Anda"
                                                type="text"
                                                value={formData.name}
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-medium text-text-main-light dark:text-text-main-dark" htmlFor="email">Email</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                                <span className="material-symbols-outlined text-[20px]">email</span>
                                            </div>
                                            <input
                                                className="block w-full pl-10 rounded-lg border-gray-200 dark:border-gray-700 bg-background-light dark:bg-background-dark focus:border-primary focus:ring-primary dark:text-white sm:text-sm h-11 focus:outline-none"
                                                id="email"
                                                placeholder="nama@email.com"
                                                type="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-medium text-text-main-light dark:text-text-main-dark" htmlFor="phone">Nomor Telepon</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                                <span className="material-symbols-outlined text-[20px]">phone</span>
                                            </div>
                                            <input
                                                className="block w-full pl-10 rounded-lg border-gray-200 dark:border-gray-700 bg-background-light dark:bg-background-dark focus:border-primary focus:ring-primary dark:text-white sm:text-sm h-11 focus:outline-none"
                                                id="phone"
                                                placeholder="0812..."
                                                type="tel"
                                                value={formData.phone}
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-medium text-text-main-light dark:text-text-main-dark" htmlFor="subject">Subjek</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                                <span className="material-symbols-outlined text-[20px]">info</span>
                                            </div>
                                            <input
                                                className="block w-full pl-10 rounded-lg border-gray-200 dark:border-gray-700 bg-background-light dark:bg-background-dark focus:border-primary focus:ring-primary dark:text-white sm:text-sm h-11 focus:outline-none"
                                                id="subject"
                                                placeholder="Konsultasi..."
                                                type="text"
                                                value={formData.subject}
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-medium text-text-main-light dark:text-text-main-dark" htmlFor="message">Pesan</label>
                                    <textarea
                                        className="block w-full p-3 rounded-lg border-gray-200 dark:border-gray-700 bg-background-light dark:bg-background-dark focus:border-primary focus:ring-primary dark:text-white sm:text-sm resize-none focus:outline-none"
                                        id="message"
                                        placeholder="Tuliskan pesan Anda disini..."
                                        rows="4"
                                        value={formData.message}
                                        onChange={handleChange}
                                    ></textarea>
                                </div>
                                <div className="mt-2">
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-[#0d1b19] bg-primary hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {loading ? 'Mengirim...' : 'Kirim Pesan'}
                                        <span className="material-symbols-outlined text-sm font-bold">send</span>
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section className="w-full h-96 relative bg-gray-200 dark:bg-gray-800">
                {/* Overlay Info on Map */}
                <div className="absolute top-4 left-4 z-10 bg-white dark:bg-surface-dark p-3 rounded-lg shadow-md flex items-center gap-2 md:hidden">
                    <span className="material-symbols-outlined text-primary">location_on</span>
                    <span className="text-sm font-medium dark:text-white">Jakarta Selatan</span>
                </div>
                <iframe
                    title="Klinik Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.1234567890!2d106.8270000!3d-6.2000000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTInMDAuMCJTIDEwNsKwNDknMzYuMCJF!5e0!3m2!1sen!2sid!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    className="w-full h-full grayscale opacity-80 hover:grayscale-0 transition-all duration-700"
                />
            </section>
        </div>
    );
};

export default Contact;
