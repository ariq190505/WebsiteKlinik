import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { doctorAPI, bookingAPI } from '../../services/api';
import { toast } from 'react-toastify';

const Booking = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const preSelectedDoctor = location.state?.doctor;

    const [doctors, setDoctors] = useState([]);
    const [formData, setFormData] = useState({
        patientName: '',
        patientPhone: '',
        patientEmail: '',
        doctorId: preSelectedDoctor?.doctorId || '',
        bookingDate: '', // HTML date input uses YYYY-MM-DD string
        bookingTime: '', // HTML time input uses HH:mm string
        notes: '',
        bookingType: 'Clinic', // Clinic, HomeCare
        address: ''
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadDoctors();
    }, []);

    const loadDoctors = async () => {
        try {
            const response = await doctorAPI.getAll();
            console.log('Public Booking - Doctor API Response:', response);
            const activeDoctors = response.data.filter(d => d.isActive);
            console.log('Public Booking - Active Doctors:', activeDoctors);
            setDoctors(activeDoctors);
        } catch (error) {
            console.error('Error loading doctors:', error);
            toast.error('Gagal memuat data dokter');
        }
    };

    const handleChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validation
        if (!formData.patientName || !formData.patientPhone || !formData.doctorId ||
            !formData.bookingDate || !formData.bookingTime) {
            toast.error('Mohon lengkapi semua field yang wajib diisi');
            return;
        }

        if (formData.bookingType === 'HomeCare' && !formData.address) {
            toast.error('Mohon lengkapi alamat untuk layanan Home Care');
            return;
        }

        setLoading(true);

        try {
            const bookingData = {
                patientName: formData.patientName,
                patientPhone: formData.patientPhone,
                patientEmail: formData.patientEmail,
                doctorId: parseInt(formData.doctorId),
                // Native inputs already provide correct string formats, but we ensure consistency
                bookingDate: formData.bookingDate,
                bookingTime: formData.bookingTime + ':00', // Append seconds for backend usually requiring HH:mm:ss
                notes: formData.notes,
                bookingType: formData.bookingType,
                address: formData.bookingType === 'HomeCare' ? formData.address : null,
                status: 'Pending'
            };

            await bookingAPI.create(bookingData);

            toast.success('Booking berhasil! Silakan tunggu konfirmasi dari admin.');

            // Reset form
            setFormData({
                patientName: '',
                patientPhone: '',
                patientEmail: '',
                doctorId: '',
                bookingDate: '',
                bookingTime: '',
                notes: ''
            });

            setTimeout(() => {
                navigate('/');
            }, 2000);

        } catch (error) {
            console.error('Error creating booking:', error);
            toast.error('Gagal membuat booking. Silakan coba lagi.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-dark-text min-h-screen flex flex-col antialiased">
            {/* Page Header */}
            <div className="text-center mb-10 md:mb-14 max-w-2xl mx-auto pt-10 px-4">
                <h2 className="text-3xl md:text-5xl font-black tracking-tight text-dark-text dark:text-white mb-4">Booking Online</h2>
                <p className="text-lg text-muted-text dark:text-gray-400">Isi form di bawah untuk membuat janji konsultasi dengan dokter spesialis kami.</p>
            </div>

            {/* Booking Form Container */}
            <div className="max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-16">
                <div className="bg-white dark:bg-[#1a2c2a] rounded-2xl shadow-xl dark:shadow-none overflow-hidden border border-border-light dark:border-[#2a3c3a]">
                    {/* Decorative Top Bar */}
                    <div className="h-2 w-full bg-gradient-to-r from-primary/60 via-primary to-primary/60"></div>
                    <div className="p-6 md:p-10 lg:p-12">
                        <form onSubmit={handleSubmit} className="space-y-8">
                            {/* Personal Info Section */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                                {/* Name Input */}
                                <div className="relative flex flex-col">
                                    <label className="text-sm font-bold text-dark-text dark:text-gray-200 mb-2 flex items-center gap-1">
                                        Nama Lengkap
                                        <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-muted-text pointer-events-none">person</span>
                                        <input
                                            className="w-full h-14 pl-12 pr-4 rounded-xl border border-border-light dark:border-[#2a3c3a] bg-gray-50 dark:bg-[#142321] text-dark-text dark:text-white placeholder-muted-text focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
                                            placeholder="Masukkan nama lengkap anda"
                                            required
                                            type="text"
                                            value={formData.patientName}
                                            onChange={(e) => handleChange('patientName', e.target.value)}
                                        />
                                    </div>
                                </div>
                                {/* Phone Input */}
                                <div className="relative flex flex-col">
                                    <label className="text-sm font-bold text-dark-text dark:text-gray-200 mb-2 flex items-center gap-1">
                                        No. Telepon
                                        <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-muted-text pointer-events-none">call</span>
                                        <input
                                            className="w-full h-14 pl-12 pr-4 rounded-xl border border-border-light dark:border-[#2a3c3a] bg-gray-50 dark:bg-[#142321] text-dark-text dark:text-white placeholder-muted-text focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
                                            placeholder="08xx-xxxx-xxxx"
                                            required
                                            type="tel"
                                            value={formData.patientPhone}
                                            onChange={(e) => handleChange('patientPhone', e.target.value)}
                                        />
                                    </div>
                                </div>
                                {/* Email Input */}
                                <div className="relative flex flex-col">
                                    <label className="text-sm font-bold text-dark-text dark:text-gray-200 mb-2">Email</label>
                                    <div className="relative">
                                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-muted-text pointer-events-none">mail</span>
                                        <input
                                            className="w-full h-14 pl-12 pr-4 rounded-xl border border-border-light dark:border-[#2a3c3a] bg-gray-50 dark:bg-[#142321] text-dark-text dark:text-white placeholder-muted-text focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
                                            placeholder="email@contoh.com"
                                            type="email"
                                            value={formData.patientEmail}
                                            onChange={(e) => handleChange('patientEmail', e.target.value)}
                                        />
                                    </div>
                                </div>
                                {/* Doctor Select */}
                                <div className="relative flex flex-col">
                                    <label className="text-sm font-bold text-dark-text dark:text-gray-200 mb-2">Pilih Dokter</label>
                                    <div className="relative">
                                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-muted-text pointer-events-none">stethoscope</span>
                                        <select
                                            className="w-full h-14 pl-12 pr-10 rounded-xl border border-border-light dark:border-[#2a3c3a] bg-gray-50 dark:bg-[#142321] text-dark-text dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none appearance-none cursor-pointer"
                                            required
                                            value={formData.doctorId}
                                            onChange={(e) => handleChange('doctorId', e.target.value)}
                                        >
                                            <option value="" disabled>Pilih dokter spesialis</option>
                                            {doctors.map((doctor) => (
                                                <option key={doctor.doctorId} value={doctor.doctorId}>
                                                    {doctor.name} ({doctor.specialization})
                                                </option>
                                            ))}
                                        </select>
                                        <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-muted-text pointer-events-none">expand_more</span>
                                    </div>
                                </div>
                                {/* Date Picker */}
                                <div className="relative flex flex-col">
                                    <label className="text-sm font-bold text-dark-text dark:text-gray-200 mb-2">Tanggal Booking</label>
                                    <div className="relative">
                                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-muted-text z-10 pointer-events-none">calendar_month</span>
                                        <input
                                            className="w-full h-14 pl-12 pr-4 rounded-xl border border-border-light dark:border-[#2a3c3a] bg-gray-50 dark:bg-[#142321] text-dark-text dark:text-white placeholder-muted-text focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
                                            type="date"
                                            required
                                            min={new Date().toISOString().split('T')[0]}
                                            value={formData.bookingDate}
                                            onChange={(e) => handleChange('bookingDate', e.target.value)}
                                        />
                                    </div>
                                </div>
                                {/* Time Picker */}
                                <div className="relative flex flex-col">
                                    <label className="text-sm font-bold text-dark-text dark:text-gray-200 mb-2">Waktu Booking</label>
                                    <div className="relative">
                                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-muted-text z-10 pointer-events-none">schedule</span>
                                        <input
                                            className="w-full h-14 pl-12 pr-4 rounded-xl border border-border-light dark:border-[#2a3c3a] bg-gray-50 dark:bg-[#142321] text-dark-text dark:text-white placeholder-muted-text focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
                                            type="time"
                                            required
                                            value={formData.bookingTime}
                                            onChange={(e) => handleChange('bookingTime', e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>
                            {/* Notes Textarea */}
                            <div className="relative flex flex-col">
                                <label className="text-sm font-bold text-dark-text dark:text-gray-200 mb-2">Catatan Tambahan (Opsional)</label>
                                <div className="relative">
                                    <span className="material-symbols-outlined absolute left-4 top-4 text-muted-text pointer-events-none">edit_note</span>
                                    <textarea
                                        className="w-full pl-12 pr-4 py-4 rounded-xl border border-border-light dark:border-[#2a3c3a] bg-gray-50 dark:bg-[#142321] text-dark-text dark:text-white placeholder-muted-text focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none resize-none"
                                        placeholder="Keluhan atau catatan khusus..."
                                        rows="3"
                                        value={formData.notes}
                                        onChange={(e) => handleChange('notes', e.target.value)}
                                    ></textarea>
                                </div>
                            </div>

                            {/* Visit Type Selection */}
                            <div className="relative flex flex-col">
                                <label className="text-sm font-bold text-dark-text dark:text-gray-200 mb-3">Tipe Kunjungan</label>
                                <div className="grid grid-cols-2 gap-4">
                                    <div
                                        onClick={() => handleChange('bookingType', 'Clinic')}
                                        className={`cursor-pointer border rounded-xl p-4 flex items-center gap-3 transition-all ${formData.bookingType === 'Clinic'
                                            ? 'border-primary bg-primary/10 ring-2 ring-primary ring-opacity-50'
                                            : 'border-border-light dark:border-[#2a3c3a] hover:bg-gray-50 dark:hover:bg-[#1e2e2c]'
                                            }`}
                                    >
                                        <span className={`material-symbols-outlined ${formData.bookingType === 'Clinic' ? 'text-primary' : 'text-muted-text'}`}>apartment</span>
                                        <div className="flex flex-col">
                                            <span className={`font-bold text-sm ${formData.bookingType === 'Clinic' ? 'text-primary' : 'text-dark-text dark:text-white'}`}>Datang ke Klinik</span>
                                            <span className="text-xs text-muted-text">Pasien datang langsung</span>
                                        </div>
                                    </div>
                                    <div
                                        onClick={() => handleChange('bookingType', 'HomeCare')}
                                        className={`cursor-pointer border rounded-xl p-4 flex items-center gap-3 transition-all ${formData.bookingType === 'HomeCare'
                                            ? 'border-primary bg-primary/10 ring-2 ring-primary ring-opacity-50'
                                            : 'border-border-light dark:border-[#2a3c3a] hover:bg-gray-50 dark:hover:bg-[#1e2e2c]'
                                            }`}
                                    >
                                        <span className={`material-symbols-outlined ${formData.bookingType === 'HomeCare' ? 'text-primary' : 'text-muted-text'}`}>home_health</span>
                                        <div className="flex flex-col">
                                            <span className={`font-bold text-sm ${formData.bookingType === 'HomeCare' ? 'text-primary' : 'text-dark-text dark:text-white'}`}>Panggil Dokter</span>
                                            <span className="text-xs text-muted-text">Dokter datang ke rumah</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Address Input (Conditional) */}
                            {formData.bookingType === 'HomeCare' && (
                                <div className="relative flex flex-col animate-fadeIn">
                                    <label className="text-sm font-bold text-dark-text dark:text-gray-200 mb-2 flex items-center gap-1">
                                        Alamat Lengkap
                                        <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <span className="material-symbols-outlined absolute left-4 top-4 text-muted-text pointer-events-none">location_on</span>
                                        <textarea
                                            className="w-full pl-12 pr-4 py-4 rounded-xl border border-border-light dark:border-[#2a3c3a] bg-gray-50 dark:bg-[#142321] text-dark-text dark:text-white placeholder-muted-text focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none resize-none"
                                            placeholder="Masukkan alamat lengkap rumah anda..."
                                            rows="3"
                                            required
                                            value={formData.address}
                                            onChange={(e) => handleChange('address', e.target.value)}
                                        ></textarea>
                                    </div>
                                    <p className="text-xs text-muted-text mt-1 ml-1">* Biaya tambahan mungkin berlaku tergantung jarak lokasi.</p>
                                </div>
                            )}
                            {/* Info Box */}
                            <div className="bg-blue-50/50 dark:bg-[#1e2e2c]/50 rounded-xl p-6 border border-blue-100 dark:border-[#2a3c3a]">
                                <div className="flex items-start gap-3">
                                    <span className="material-symbols-outlined text-blue-500 mt-0.5">info</span>
                                    <div>
                                        <h4 className="font-bold text-dark-text dark:text-white text-sm mb-2">Informasi Penting</h4>
                                        <ul className="text-sm text-muted-text dark:text-gray-400 space-y-1 list-disc list-inside marker:text-blue-400">
                                            <li>Booking akan dikonfirmasi via WhatsApp dalam 1x24 jam.</li>
                                            <li>Pastikan nomor telepon yang anda masukkan aktif.</li>
                                            <li>Harap datang 15 menit sebelum jadwal konsultasi.</li>
                                            <li>Pembatalan maksimal 2 jam sebelum jadwal.</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            {/* Submit Button */}
                            <div className="pt-2">
                                <button
                                    className="w-full h-14 bg-primary text-[#111817] text-base font-extrabold rounded-xl hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed"
                                    type="submit"
                                    disabled={loading}
                                >
                                    {loading ? 'Memproses...' : 'Kirim Booking'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Booking;
