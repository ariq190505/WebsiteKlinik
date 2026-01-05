import React, { useEffect, useState } from 'react';
import { bookingAPI } from '../../services/api';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

const MyBookings = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const res = await bookingAPI.getMyBookings(user.userId, user.phone);
            setBookings(res.data);
        } catch (error) {
            console.error("Error loading bookings:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-[#111318]">Janji Temu Saya</h2>
            </div>

            {loading ? (
                <div className="text-center p-8 text-slate-500">Memuat data...</div>
            ) : (
                <div className="grid gap-6">
                    {bookings.length > 0 ? (
                        bookings.map((booking) => (
                            <div key={booking.bookingId} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                    <div className="flex items-start gap-4">
                                        <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0
                                            ${booking.status === 'Confirmed' ? 'bg-green-50 text-green-600' :
                                                booking.status === 'Pending' ? 'bg-orange-50 text-orange-600' :
                                                    'bg-slate-50 text-slate-600'}`}>
                                            <span className="material-symbols-outlined">event</span>
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-slate-800">
                                                {format(new Date(booking.bookingDate), 'EEEE, dd MMMM yyyy', { locale: id })}
                                            </h3>
                                            <p className="text-slate-500 text-sm mb-1">
                                                Jam: {booking.bookingTime.substring(0, 5)} WIB
                                            </p>
                                            <div className="flex items-center gap-2 text-sm text-slate-600">
                                                <span className="material-symbols-outlined text-base">person</span>
                                                Dokter: {booking.doctor?.name}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-end gap-2">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold
                                            ${booking.status === 'Confirmed' ? 'bg-green-100 text-green-700' :
                                                booking.status === 'Pending' ? 'bg-orange-100 text-orange-700' :
                                                    booking.status === 'Rejected' ? 'bg-red-100 text-red-700' :
                                                        'bg-slate-100 text-slate-700'}`}>
                                            {booking.status}
                                        </span>
                                        <span className="text-xs text-slate-400">ID: #{booking.bookingId}</span>
                                    </div>
                                </div>
                                {booking.notes && (
                                    <div className="mt-4 pt-4 border-t border-slate-100 text-sm text-slate-600">
                                        <span className="font-semibold">Catatan:</span> {booking.notes}
                                    </div>
                                )}
                            </div>
                        ))
                    ) : (
                        <div className="text-center p-12 bg-white rounded-xl border border-slate-200 border-dashed">
                            <span className="material-symbols-outlined text-4xl text-slate-300 mb-2">event_busy</span>
                            <p className="text-slate-500">Anda belum memiliki riwayat booking.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default MyBookings;
