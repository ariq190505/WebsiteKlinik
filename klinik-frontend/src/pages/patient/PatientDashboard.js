import React, { useEffect, useState } from 'react';
import { bookingAPI } from '../../services/api';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

const PatientDashboard = () => {
    const [stats, setStats] = useState({
        total: 0,
        pending: 0,
        completed: 0
    });
    const [recentBookings, setRecentBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            // Fetch bookings for current user
            const res = await bookingAPI.getMyBookings(user.userId, user.phone);
            const bookings = res.data;

            setStats({
                total: bookings.length,
                pending: bookings.filter(b => b.status === "Pending").length,
                completed: bookings.filter(b => b.status === "Completed").length
            });

            setRecentBookings(bookings.slice(0, 5)); // Get top 5 recent
        } catch (error) {
            console.error("Error loading dashboard:", error);
        } finally {
            setLoading(false);
        }
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'Pending':
                return (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-700">
                        <span className="size-1.5 rounded-full bg-orange-500"></span>Pending
                    </span>
                );
            case 'Confirmed':
                return (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                        <span className="size-1.5 rounded-full bg-green-500"></span>Confirmed
                    </span>
                );
            case 'Completed':
                return (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                        <span className="size-1.5 rounded-full bg-blue-500"></span>Completed
                    </span>
                );
            case 'Rejected':
                return (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700">
                        <span className="size-1.5 rounded-full bg-red-500"></span>Rejected
                    </span>
                );
            default:
                return <span className="text-xs font-medium">{status}</span>;
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                <p className="mt-4 text-slate-500">Memuat dashboard...</p>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {/* Page Heading */}
            <div className="flex flex-col gap-1">
                <h2 className="text-3xl font-bold text-[#111318] tracking-tight">Dashboard Pasien</h2>
                <p className="text-slate-500">Selamat datang kembali, {user.username || 'Pasien'}. Berikut ringkasan aktivitas Anda.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Total Booking */}
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-4">
                    <div className="flex items-start justify-between">
                        <div className="p-3 bg-blue-50 rounded-lg text-primary">
                            <span className="material-symbols-outlined">calendar_month</span>
                        </div>
                    </div>
                    <div>
                        <p className="text-slate-500 text-sm font-medium">Total Booking</p>
                        <h3 className="text-2xl font-bold text-[#111318] mt-1">{stats.total}</h3>
                        <p className="text-slate-400 text-xs mt-1">Semua riwayat</p>
                    </div>
                </div>

                {/* Menunggu Konfirmasi */}
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-4">
                    <div className="flex items-start justify-between">
                        <div className="p-3 bg-orange-50 rounded-lg text-orange-600">
                            <span className="material-symbols-outlined">pending</span>
                        </div>
                    </div>
                    <div>
                        <p className="text-slate-500 text-sm font-medium">Menunggu Konfirmasi</p>
                        <h3 className="text-2xl font-bold text-orange-600 mt-1">{stats.pending}</h3>
                        <p className="text-slate-400 text-xs mt-1">Segera diproses</p>
                    </div>
                </div>

                {/* Selesai */}
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-4">
                    <div className="flex items-start justify-between">
                        <div className="p-3 bg-green-50 rounded-lg text-green-600">
                            <span className="material-symbols-outlined">check_circle</span>
                        </div>
                    </div>
                    <div>
                        <p className="text-slate-500 text-sm font-medium">Selesai</p>
                        <h3 className="text-2xl font-bold text-green-600 mt-1">{stats.completed}</h3>
                        <p className="text-slate-400 text-xs mt-1">Layanan tuntas</p>
                    </div>
                </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                    <h3 className="text-lg font-bold text-[#111318]">Aktivitas Terkini</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-slate-500 font-medium">
                            <tr>
                                <th className="px-6 py-4">Tanggal & Jam</th>
                                <th className="px-6 py-4">Dokter & Layanan</th>
                                <th className="px-6 py-4">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {recentBookings.length > 0 ? (
                                recentBookings.map((booking) => (
                                    <tr key={booking.bookingId} className="hover:bg-slate-50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col">
                                                <span className="font-bold text-[#111318]">
                                                    {format(new Date(booking.bookingDate), 'dd MMM yyyy', { locale: id })}
                                                </span>
                                                <span className="text-xs text-slate-500">{booking.bookingTime.substring(0, 5)} WIB</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col">
                                                <span className="font-medium text-[#111318]">{booking.doctor?.name || '-'}</span>
                                                <span className="text-xs text-slate-500">{booking.bookingType}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            {getStatusBadge(booking.status)}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="3" className="px-6 py-8 text-center text-slate-500">
                                        Belum ada aktivitas booking.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default PatientDashboard;
