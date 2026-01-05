import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { doctorAPI, bookingAPI } from '../../services/api';
import { toast } from 'react-toastify';
import { format } from 'date-fns';

const NewBooking = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    const [doctors, setDoctors] = useState([]);
    const [formData, setFormData] = useState({
        patientName: user.name || user.username || '', // Auto-fill
        patientPhone: user.phone || '', // Auto-fill
        patientEmail: user.email || '', // Auto-fill
        doctorId: '',
        bookingDate: '',
        bookingTime: '',
        notes: '',
        bookingType: 'Clinic',
        address: ''
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadDoctors();
    }, []);

    const loadDoctors = async () => {
        try {
            const response = await doctorAPI.getAll();
            console.log('Doctor API Response:', response);
            console.log('Doctors Data:', response.data);
            const activeDoctors = response.data.filter(d => d.isActive);
            console.log('Active Doctors:', activeDoctors);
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

        // Basic Validation
        if (!formData.doctorId || !formData.bookingDate || !formData.bookingTime) {
            toast.error('Mohon lengkapi data dokter dan waktu kunjungan');
            return;
        }

        if (formData.bookingType === 'HomeCare' && !formData.address) {
            toast.error('Mohon isi alamat lengkap untuk Home Care');
            return;
        }

        setLoading(true);

        try {
            const bookingData = {
                userId: user.userId, // Link to current user
                patientName: formData.patientName,
                patientPhone: formData.patientPhone,
                patientEmail: formData.patientEmail,
                doctorId: parseInt(formData.doctorId),
                bookingDate: formData.bookingDate,
                bookingTime: formData.bookingTime + ':00',
                notes: formData.notes,
                bookingType: formData.bookingType,
                address: formData.bookingType === 'HomeCare' ? formData.address : null,
                status: 'Pending'
            };

            await bookingAPI.create(bookingData);

            toast.success('Janji temu berhasil dibuat! 🎉');
            navigate('/patient/my-bookings');

        } catch (error) {
            console.error('Error creating booking:', error);
            toast.error('Gagal membuat janji temu. Silakan coba lagi.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col gap-1">
                <h2 className="text-3xl font-bold text-[#111318] tracking-tight">Buat Janji Baru</h2>
                <p className="text-slate-500">Silakan isi formulir di bawah ini untuk membuat janji temu.</p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                {/* Header Decoration */}
                <div className="h-2 w-full bg-gradient-to-r from-primary to-blue-500"></div>

                <div className="p-6 md:p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Auto-filled Info Alert */}
                        <div className="bg-blue-50 text-blue-800 text-sm p-4 rounded-xl flex items-start gap-3">
                            <span className="material-symbols-outlined mt-0.5">info</span>
                            <div>
                                <p className="font-bold">Info Terisi Otomatis</p>
                                <p>Janji temu ini akan tercatat atas nama <span className="font-bold">{formData.patientName}</span> ({formData.patientPhone}).</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Doctor Selection */}
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-bold text-[#111318]">Pilih Dokter <span className="text-red-500">*</span></label>
                                <div className="relative">
                                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">stethoscope</span>
                                    <select
                                        className="w-full h-12 pl-12 pr-4 rounded-xl border border-slate-200 text-[#111318] focus:ring-2 focus:ring-primary focus:border-transparent outline-none appearance-none cursor-pointer bg-slate-50 focus:bg-white transition-all"
                                        required
                                        value={formData.doctorId}
                                        onChange={(e) => handleChange('doctorId', e.target.value)}
                                    >
                                        <option value="" disabled>Pilih Dokter Spesialis</option>
                                        {doctors.map((doctor) => (
                                            <option key={doctor.doctorId} value={doctor.doctorId}>
                                                {doctor.name} ({doctor.specialization})
                                            </option>
                                        ))}
                                    </select>
                                    <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">expand_more</span>
                                </div>
                            </div>

                            {/* Service Type */}
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-bold text-[#111318]">Tipe Layanan</label>
                                <div className="grid grid-cols-2 gap-3 h-12">
                                    <div
                                        onClick={() => handleChange('bookingType', 'Clinic')}
                                        className={`cursor-pointer border rounded-xl flex items-center justify-center gap-2 transition-all font-medium text-sm
                                        ${formData.bookingType === 'Clinic'
                                                ? 'border-primary bg-primary/10 text-primary ring-1 ring-primary'
                                                : 'border-slate-200 text-slate-500 hover:bg-slate-50'}`}
                                    >
                                        <span className="material-symbols-outlined text-lg">apartment</span>
                                        Klinik
                                    </div>
                                    <div
                                        onClick={() => handleChange('bookingType', 'HomeCare')}
                                        className={`cursor-pointer border rounded-xl flex items-center justify-center gap-2 transition-all font-medium text-sm
                                        ${formData.bookingType === 'HomeCare'
                                                ? 'border-primary bg-primary/10 text-primary ring-1 ring-primary'
                                                : 'border-slate-200 text-slate-500 hover:bg-slate-50'}`}
                                    >
                                        <span className="material-symbols-outlined text-lg">home_health</span>
                                        Home Care
                                    </div>
                                </div>
                            </div>

                            {/* Date */}
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-bold text-[#111318]">Tanggal Kunjungan <span className="text-red-500">*</span></label>
                                <div className="relative">
                                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">calendar_today</span>
                                    <input
                                        type="date"
                                        className="w-full h-12 pl-12 pr-4 rounded-xl border border-slate-200 text-[#111318] focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-slate-50 focus:bg-white transition-all"
                                        min={new Date().toISOString().split('T')[0]}
                                        required
                                        value={formData.bookingDate}
                                        onChange={(e) => handleChange('bookingDate', e.target.value)}
                                    />
                                </div>
                            </div>

                            {/* Time */}
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-bold text-[#111318]">Jam Kunjungan <span className="text-red-500">*</span></label>
                                <div className="relative">
                                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">schedule</span>
                                    <input
                                        type="time"
                                        className="w-full h-12 pl-12 pr-4 rounded-xl border border-slate-200 text-[#111318] focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-slate-50 focus:bg-white transition-all"
                                        required
                                        value={formData.bookingTime}
                                        onChange={(e) => handleChange('bookingTime', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Address for HomeCare */}
                        {formData.bookingType === 'HomeCare' && (
                            <div className="flex flex-col gap-2 animate-in fade-in slide-in-from-top-2">
                                <label className="text-sm font-bold text-[#111318]">Alamat Lengkap <span className="text-red-500">*</span></label>
                                <div className="relative">
                                    <span className="material-symbols-outlined absolute left-4 top-4 text-slate-400 pointer-events-none">location_on</span>
                                    <textarea
                                        className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 text-[#111318] focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-slate-50 focus:bg-white transition-all resize-none"
                                        rows="3"
                                        placeholder="Masukkan alamat lengkap penjemputan..."
                                        required
                                        value={formData.address}
                                        onChange={(e) => handleChange('address', e.target.value)}
                                    ></textarea>
                                </div>
                            </div>
                        )}

                        {/* Notes */}
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-bold text-[#111318]">Keluhan / Catatan</label>
                            <div className="relative">
                                <span className="material-symbols-outlined absolute left-4 top-4 text-slate-400 pointer-events-none">edit_note</span>
                                <textarea
                                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 text-[#111318] focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-slate-50 focus:bg-white transition-all resize-none"
                                    rows="3"
                                    placeholder="Jelaskan keluhan singkat anda..."
                                    value={formData.notes}
                                    onChange={(e) => handleChange('notes', e.target.value)}
                                ></textarea>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div className="pt-4 flex justify-end">
                            <button
                                type="submit"
                                disabled={loading}
                                className="h-12 px-8 rounded-xl bg-primary hover:bg-primary-dark text-[#111318] font-bold shadow-soft hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-[#111318]/30 border-t-[#111318] rounded-full animate-spin"></div>
                                        Memproses...
                                    </>
                                ) : (
                                    <>
                                        <span className="material-symbols-outlined">send</span>
                                        Kirim Permintaan
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default NewBooking;
