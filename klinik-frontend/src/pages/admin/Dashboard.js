import React, { useState, useEffect } from 'react';
import { bookingAPI, medicineAPI, paymentAPI } from '../../services/api';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';
import theme from '../../theme/theme';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalBookings: 0,
    pendingBookings: 0,
    confirmedBookings: 0,
    lowStockMedicines: 0
  });
  const [recentBookings, setRecentBookings] = useState([]);
  const [lowStockMedicines, setLowStockMedicines] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [bookingsRes, medicinesRes, paymentsRes] = await Promise.all([
        bookingAPI.getAll(),
        medicineAPI.getLowStock(),
        paymentAPI.getAll()
      ]);

      const bookings = bookingsRes.data;
      const payments = paymentsRes.data || [];

      // Calculate stats
      const pending = bookings.filter(b => b.status === 'Pending').length;
      const confirmed = bookings.filter(b => b.status === 'Confirmed').length;
      const total = bookings.length;
      const lowStock = medicinesRes.data.length;

      // Calculate Daily Income
      const today = new Date().toISOString().split('T')[0];
      const dailyIncome = payments
        .filter(p => p.createdAt.startsWith(today))
        .reduce((sum, p) => sum + p.totalAmount, 0);

      setStats({
        totalBookings: total,
        pendingBookings: pending,
        confirmedBookings: confirmed,
        lowStockMedicines: lowStock,
        dailyIncome: dailyIncome
      });

      // Prepare Chart Data
      const data = [
        { name: 'Pending', count: pending, color: '#f59e0b' }, // amber-500
        { name: 'Confirmed', count: confirmed, color: '#10b981' }, // emerald-500
        { name: 'Completed', count: bookings.filter(b => b.status === 'Completed').length, color: '#3b82f6' }, // blue-500
        { name: 'Rejected', count: bookings.filter(b => b.status === 'Rejected').length, color: '#ef4444' }, // red-500
      ];
      setChartData(data);

      setRecentBookings(bookings.slice(0, 5));
      setLowStockMedicines(medicinesRes.data.slice(0, 5));
      setLoading(false);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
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
        <p className="mt-4 text-slate-500">Memuat data dashboard...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Page Heading */}
      <div className="flex flex-col gap-1">
        <h2 className="text-3xl font-bold text-[#111318] dark:text-white tracking-tight">Dashboard Overview</h2>
        <p className="text-slate-500 dark:text-slate-400">Ringkasan aktivitas klinik dan status operasional hari ini</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Booking */}
        <div className="bg-white dark:bg-[#1a202c] p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col gap-4">
          <div className="flex items-start justify-between">
            <div className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg text-primary">
              <span className="material-symbols-outlined">calendar_today</span>
            </div>
          </div>
          <div>
            <p className="text-slate-500 text-sm font-medium">Total Booking</p>
            <h3 className="text-2xl font-bold text-[#111318] dark:text-white mt-1">{stats.totalBookings}</h3>
          </div>
        </div>

        {/* Pendapatan Hari Ini */}
        <div className="bg-white dark:bg-[#1a202c] p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col gap-4">
          <div className="flex items-start justify-between">
            <div className="p-3 bg-green-50 dark:bg-green-900/30 rounded-lg text-green-600">
              <span className="material-symbols-outlined">payments</span>
            </div>
          </div>
          <div>
            <p className="text-slate-500 text-sm font-medium">Pendapatan Hari Ini</p>
            <h3 className="text-2xl font-bold text-green-600 mt-1">Rp {stats.dailyIncome?.toLocaleString('id-ID') || 0}</h3>
            <p className="text-slate-400 text-xs mt-1">Realtime Update</p>
          </div>
        </div>

        {/* Perlu Konfirmasi */}
        <div className="bg-white dark:bg-[#1a202c] p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col gap-4">
          <div className="flex items-start justify-between">
            <div className="p-3 bg-orange-50 dark:bg-orange-900/30 rounded-lg text-orange-600">
              <span className="material-symbols-outlined">schedule</span>
            </div>
            {stats.pendingBookings > 0 && <span className="size-2 bg-orange-500 rounded-full animate-pulse"></span>}
          </div>
          <div>
            <p className="text-slate-500 text-sm font-medium">Perlu Konfirmasi</p>
            <h3 className="text-2xl font-bold text-orange-600 mt-1">{stats.pendingBookings}</h3>
            <p className="text-slate-400 text-xs mt-1">Pending action</p>
          </div>
        </div>

        {/* Stok Obat Kritis */}
        <div className="bg-white dark:bg-[#1a202c] p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col gap-4">
          <div className="flex items-start justify-between">
            <div className="p-3 bg-red-50 dark:bg-red-900/30 rounded-lg text-red-600">
              <span className="material-symbols-outlined">warning</span>
            </div>
            {stats.lowStockMedicines > 0 && (
              <span className="text-xs font-semibold px-2 py-1 bg-red-50 text-red-700 rounded-full">Urgent</span>
            )}
          </div>
          <div>
            <p className="text-slate-500 text-sm font-medium">Stok Obat Kritis</p>
            <h3 className="text-2xl font-bold text-red-600 mt-1">{stats.lowStockMedicines} Items</h3>
            <p className="text-slate-400 text-xs mt-1">Stok &lt; Minimum</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Statistics Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-[#1a202c] p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-[#111318] dark:text-white">Statistik Booking</h3>
              <p className="text-slate-500 text-sm">Overview performa booking berdasarkan status</p>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
                <Tooltip
                  cursor={{ fill: 'transparent' }}
                  contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="count" radius={[4, 4, 0, 0]} barSize={50}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Medicine Stock Alerts */}
        <div className="bg-white dark:bg-[#1a202c] p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-[#111318] dark:text-white">Peringatan Stok Obat</h3>
          </div>
          <div className="flex-1 flex flex-col gap-5 overflow-y-auto pr-2 max-h-[300px]">
            {lowStockMedicines.length > 0 ? (
              lowStockMedicines.map((medicine) => (
                <div key={medicine.medicineId} className="flex flex-col gap-2">
                  <div className="flex justify-between items-center">
                    <div className="flex flex-col">
                      <p className="text-sm font-semibold text-[#111318] dark:text-white">{medicine.name}</p>
                      <p className="text-xs text-slate-500">Min: {medicine.minStock} | Stok: <span className="text-red-600 font-bold">{medicine.stock} {medicine.unit}</span></p>
                    </div>
                    <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded">Critical</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className="bg-red-500 h-2 rounded-full" style={{ width: `${Math.min((medicine.stock / medicine.minStock) * 100, 100)}%` }}></div>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-slate-500">
                <span className="material-symbols-outlined text-4xl text-green-500 mb-2">check_circle</span>
                <p className="text-sm">Semua stok aman</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Section: Table + Info Card */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Booking Table */}
        <div className="xl:col-span-2 bg-white dark:bg-[#1a202c] rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
            <h3 className="text-lg font-bold text-[#111318] dark:text-white">Booking Terbaru</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-background-light dark:bg-slate-800 text-slate-500 font-medium">
                <tr>
                  <th className="px-6 py-4">Pasien</th>
                  <th className="px-6 py-4">Dokter & Jadwal</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {recentBookings.length > 0 ? (
                  recentBookings.map((booking) => (
                    <tr key={booking.bookingId} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-bold text-[#111318] dark:text-white">{booking.patientName}</span>
                          <span className="text-xs text-slate-500">{booking.patientPhone}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-medium">{booking.doctor?.name || '-'}</span>
                          <span className="text-xs text-slate-500">
                            {format(new Date(booking.bookingDate), 'dd MMM yyyy', { locale: id })}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        {getStatusBadge(booking.status)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={3} className="px-6 py-8 text-center text-slate-500">
                      Belum ada data booking terbaru
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Info Admin Card */}
        <div className="bg-cyan-700 dark:bg-cyan-900 rounded-xl shadow-lg p-6 text-white flex flex-col justify-between relative overflow-hidden h-[300px]">
          {/* Background Pattern */}
          <div className="absolute -top-10 -right-10 size-40 bg-white/10 rounded-full blur-2xl"></div>
          <div className="absolute top-20 -left-10 size-32 bg-cyan-400/20 rounded-full blur-xl"></div>

          <div className="relative z-10">
            <h3 className="text-lg font-bold">Klinik Sehat</h3>
            <p className="text-cyan-100 text-sm">Dashboard Admin</p>
          </div>

          <div className="relative z-10 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="bg-cyan-800/80 text-xs font-bold px-3 py-1 rounded-full border border-cyan-600">Online</span>
              <span className="text-sm font-medium">Server Stabil</span>
            </div>
            <div>
              <p className="text-cyan-100 text-sm leading-relaxed">
                Semua sistem berjalan normal. Pemantauan realtime aktif.
              </p>
            </div>
          </div>

          <div className="relative z-10 mt-6 pt-6 border-t border-cyan-600/50 flex flex-col gap-1">
            <p className="text-xs text-cyan-200 font-medium uppercase tracking-wider">Status Sistem</p>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold">98%</span>
              <span className="text-xs text-cyan-200">Updated: Just now</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;