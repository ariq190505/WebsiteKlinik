import React, { useEffect, useState } from 'react';
import { purchaseAPI, paymentAPI } from '../../services/api';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

const Report = () => {
  const [activeTab, setActiveTab] = useState('summary'); // summary, payments, purchases
  const [purchases, setPurchases] = useState([]);
  const [payments, setPayments] = useState([]);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [purchaseRes, paymentRes] = await Promise.all([
        purchaseAPI.getAll(),
        paymentAPI.getAll()
      ]);
      setPurchases(purchaseRes.data);
      setPayments(paymentRes.data);
    } catch (error) {
      console.error("Error loading reports:", error);
    } finally {
      setLoading(false);
    }
  };

  const filterByDate = (data, field) => {
    return data.filter(item => {
      const date = new Date(item[field]);
      if (startDate && date < new Date(startDate)) return false;
      if (endDate) {
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        if (date > end) return false;
      }
      return true;
    });
  };

  const filteredPurchases = filterByDate(purchases, 'purchaseDate');
  const filteredPayments = filterByDate(payments, 'createdAt');

  const totalPurchase = filteredPurchases.reduce((sum, item) => sum + item.totalAmount, 0);
  const totalIncome = filteredPayments.reduce((sum, item) => sum + item.totalAmount, 0);
  const profit = totalIncome - totalPurchase;

  // Prepare Chart Data (Group by Date)
  const getChartData = () => {
    const map = new Map();

    filteredPayments.forEach(p => {
      const d = format(new Date(p.createdAt), 'yyyy-MM-dd');
      if (!map.has(d)) map.set(d, { date: d, income: 0, expense: 0 });
      map.get(d).income += p.totalAmount;
    });

    filteredPurchases.forEach(p => {
      const d = format(new Date(p.purchaseDate), 'yyyy-MM-dd');
      if (!map.has(d)) map.set(d, { date: d, income: 0, expense: 0 });
      map.get(d).expense += p.totalAmount;
    });

    return Array.from(map.values()).sort((a, b) => new Date(a.date) - new Date(b.date));
  };

  const chartData = getChartData();

  const handleExportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text('Laporan Keuangan Klinik', 14, 22);

    doc.setFontSize(11);
    doc.text(`Periode: ${startDate || 'Awal'} s/d ${endDate || 'Sekarang'}`, 14, 30);

    // Summary
    doc.text(`Total Pemasukan : Rp ${totalIncome.toLocaleString('id-ID')}`, 14, 40);
    doc.text(`Total Pengeluaran: Rp ${totalPurchase.toLocaleString('id-ID')}`, 14, 46);
    doc.text(`Keuntungan Bersih: Rp ${profit.toLocaleString('id-ID')}`, 14, 52);

    // Detail Table based on Active Tab
    if (activeTab === 'purchases') {
      autoTable(doc, {
        startY: 60,
        head: [['ID', 'Tanggal', 'Supplier', 'Total']],
        body: filteredPurchases.map(p => [
          `#${p.purchaseId}`,
          format(new Date(p.purchaseDate), 'dd MMM yyyy'),
          p.supplierName,
          `Rp ${p.totalAmount.toLocaleString('id-ID')}`
        ]),
      });
    } else {
      autoTable(doc, {
        startY: 60,
        head: [['ID', 'Tanggal', 'Pasien', 'Total']],
        body: filteredPayments.map(p => [
          `INV-${p.paymentId}`,
          format(new Date(p.createdAt), 'dd MMM yyyy HH:mm'),
          p.booking?.patientName || 'Umum',
          `Rp ${p.totalAmount.toLocaleString('id-ID')}`
        ]),
      });
    }

    doc.save('Laporan_Keuangan.pdf');
  };

  if (loading) {
    return <div className="p-8 text-center text-slate-500">Memuat laporan...</div>;
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-[#111318] dark:text-white tracking-tight">Laporan Keuangan</h2>
          <p className="text-slate-500 dark:text-slate-400">Analisis performa finansial klinik Anda</p>
        </div>
        <div className="flex items-center gap-2 bg-white dark:bg-[#1a202c] p-1 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm">
          <button
            onClick={() => setActiveTab('summary')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'summary' ? 'bg-primary text-white shadow' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            Ringkasan
          </button>
          <button
            onClick={() => setActiveTab('payments')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'payments' ? 'bg-primary text-white shadow' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            Pemasukan (Invoice)
          </button>
          <button
            onClick={() => setActiveTab('purchases')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'purchases' ? 'bg-primary text-white shadow' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            Pembelian
          </button>
        </div>
      </div>

      {/* Filter Section */}
      <div className="bg-white dark:bg-[#1a202c] p-4 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 w-full md:w-auto">
          <span className="material-symbols-outlined text-slate-400">filter_alt</span>
          <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Filter Periode:</span>
        </div>
        <div className="flex flex-1 items-center gap-3 w-full md:w-auto">
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full md:w-40 px-3 py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-lg text-sm focus:ring-2 focus:ring-primary/50"
          />
          <span className="text-slate-400">-</span>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full md:w-40 px-3 py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-lg text-sm focus:ring-2 focus:ring-primary/50"
          />
          {(startDate || endDate) && (
            <button
              onClick={() => { setStartDate(''); setEndDate(''); }}
              className="p-2 text-slate-400 hover:text-red-500 transition-colors"
              title="Reset Filter"
            >
              <span className="material-symbols-outlined text-lg">restart_alt</span>
            </button>
          )}
        </div>
        {activeTab !== 'summary' && (
          <button
            onClick={handleExportPDF}
            disabled={activeTab === 'payments' && filteredPayments.length === 0 || activeTab === 'purchases' && filteredPurchases.length === 0}
            className="w-full md:w-auto px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className="material-symbols-outlined text-lg">picture_as_pdf</span>
            Export PDF
          </button>
        )}
      </div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-[#1a202c] p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm relative overflow-hidden group">
          <div className="absolute right-0 top-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <span className="material-symbols-outlined text-8xl text-green-600">payments</span>
          </div>
          <div className="relative z-10">
            <p className="text-slate-500 text-sm font-medium mb-1">Total Pemasukan</p>
            <h3 className="text-3xl font-bold text-green-600">Rp {totalIncome.toLocaleString('id-ID')}</h3>
            <div className="mt-4 flex items-center gap-2">
              <span className="px-2 py-1 rounded-full bg-green-50 text-green-700 text-xs font-bold flex items-center gap-1">
                <span className="material-symbols-outlined text-xs">trending_up</span> Invoice
              </span>
              <span className="text-slate-400 text-xs">Terbayar</span>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-[#1a202c] p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm relative overflow-hidden group">
          <div className="absolute right-0 top-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <span className="material-symbols-outlined text-8xl text-red-600">shopping_cart</span>
          </div>
          <div className="relative z-10">
            <p className="text-slate-500 text-sm font-medium mb-1">Total Pengeluaran</p>
            <h3 className="text-3xl font-bold text-red-600">Rp {totalPurchase.toLocaleString('id-ID')}</h3>
            <div className="mt-4 flex items-center gap-2">
              <span className="px-2 py-1 rounded-full bg-red-50 text-red-700 text-xs font-bold flex items-center gap-1">
                <span className="material-symbols-outlined text-xs">trending_down</span> Stok
              </span>
              <span className="text-slate-400 text-xs">Beli Obat</span>
            </div>
          </div>
        </div>

        <div className={`bg-white dark:bg-[#1a202c] p-6 rounded-xl border-l-4 ${profit >= 0 ? 'border-primary' : 'border-orange-500'} border-y border-r border-slate-200 dark:border-slate-700 shadow-sm relative overflow-hidden`}>
          <div className="relative z-10">
            <p className="text-slate-500 text-sm font-medium mb-1">Laba Bersih (Net Profit)</p>
            <h3 className={`text-3xl font-bold ${profit >= 0 ? 'text-primary' : 'text-orange-500'}`}>
              {profit < 0 ? '-' : ''} Rp {Math.abs(profit).toLocaleString('id-ID')}
            </h3>
            <p className="text-slate-400 text-xs mt-4">
              {profit >= 0 ? 'Kondisi keuangan sehat' : 'Perlu evaluasi pengeluaran'}
            </p>
          </div>
        </div>
      </div>

      {/* CHART SECTION */}
      {activeTab === 'summary' && (
        <div className="bg-white dark:bg-[#1a202c] p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-[#111318] dark:text-white">Tren Keuangan</h3>
            <p className="text-slate-500 text-sm">Grafik pergerakan pemasukan dan pengeluaran</p>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" tickFormatter={(d) => format(new Date(d), 'dd MMM')} axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <Tooltip
                  contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                  formatter={(value) => `Rp ${value.toLocaleString('id-ID')}`}
                  labelFormatter={(label) => format(new Date(label), 'dd MMMM yyyy', { locale: id })}
                />
                <Area type="monotone" dataKey="income" name="Pemasukan" stroke="#10b981" fillOpacity={1} fill="url(#colorIncome)" strokeWidth={2} />
                <Area type="monotone" dataKey="expense" name="Pengeluaran" stroke="#ef4444" fillOpacity={1} fill="url(#colorExpense)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* TABLES */}
      {activeTab !== 'summary' && (
        <div className="bg-white dark:bg-[#1a202c] rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden flex flex-col">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 font-medium border-b border-slate-100 dark:border-slate-700">
                <tr>
                  <th className="px-6 py-4">ID Transaksi</th>
                  <th className="px-6 py-4">Tanggal</th>
                  <th className="px-6 py-4">{activeTab === 'payments' ? 'Pasien' : 'Supplier'}</th>
                  <th className="px-6 py-4 text-right">Total Nominal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {activeTab === 'payments' ? (
                  filteredPayments.length > 0 ? filteredPayments.map((p) => (
                    <tr key={p.paymentId} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="px-6 py-4 font-mono text-xs text-slate-500">INV-{p.paymentId}</td>
                      <td className="px-6 py-4 text-[#111318] dark:text-white">
                        {format(new Date(p.createdAt), 'dd MMMM yyyy HH:mm', { locale: id })}
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-medium text-[#111318] dark:text-white">{p.booking?.patientName || 'Umum'}</div>
                      </td>
                      <td className="px-6 py-4 text-right font-bold text-green-600">
                        + Rp {p.totalAmount.toLocaleString('id-ID')}
                      </td>
                    </tr>
                  )) : (
                    <tr><td colSpan={4} className="px-6 py-8 text-center text-slate-500">Tidak ada data pemasukan</td></tr>
                  )
                ) : (
                  filteredPurchases.length > 0 ? filteredPurchases.map((p) => (
                    <tr key={p.purchaseId} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="px-6 py-4 font-mono text-xs text-slate-500">#{p.purchaseId}</td>
                      <td className="px-6 py-4 text-[#111318] dark:text-white">
                        {format(new Date(p.purchaseDate), 'dd MMMM yyyy', { locale: id })}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-slate-400 text-lg">local_shipping</span>
                          <span className="font-medium text-[#111318] dark:text-white">{p.supplierName}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right font-bold text-red-600">
                        - Rp {p.totalAmount.toLocaleString('id-ID')}
                      </td>
                    </tr>
                  )) : (
                    <tr><td colSpan={4} className="px-6 py-8 text-center text-slate-500">Tidak ada data pembelian</td></tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Report;
