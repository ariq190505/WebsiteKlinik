import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Sidebar = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const menuItems = [
        { text: 'Dashboard', icon: 'dashboard', path: '/admin/dashboard' },
        { text: 'Booking Management', icon: 'calendar_month', path: '/admin/bookings' },
        { text: 'Manajemen Pasien', icon: 'group', path: '/admin/patients' },
        { text: 'Rekam Medis (EMR)', icon: 'clinical_notes', path: '/admin/medical-records' },
        { text: 'Obat & Layanan', icon: 'medical_services', path: '/admin/medicines' },
        { text: 'Stok Obat', icon: 'inventory_2', path: '/admin/stock' },
        { text: 'Kasir / Invoice', icon: 'point_of_sale', path: '/admin/payments' },
        { text: 'Laporan', icon: 'description', path: '/admin/reports' },
    ];

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/admin/login');
    };

    return (
        <aside className="w-72 bg-white dark:bg-[#1a202c] border-r border-[#e5e7eb] dark:border-[#2d3748] flex-shrink-0 fixed h-full z-20 flex flex-col">
            <div className="p-6 flex items-center gap-3">
                <img src="/images/logo.png" alt="Klinik Sehat" className="h-16 w-auto object-contain" />
                <div className="flex flex-col">
                    <h1 className="text-lg font-bold leading-tight text-[#111318] dark:text-white">Admin Panel</h1>
                    <p className="text-slate-500 text-xs font-medium">Klinik Sehat</p>
                </div>
            </div>

            <nav className="flex-1 px-4 py-2 flex flex-col gap-2 overflow-y-auto">
                {menuItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-colors group ${isActive
                                ? 'bg-primary/10 text-primary'
                                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                                }`}
                        >
                            <span className="material-symbols-outlined">{item.icon}</span>
                            <span className={`text-sm ${isActive ? 'font-bold' : 'font-medium'}`}>{item.text}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-[#e5e7eb] dark:border-[#2d3748]">
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center gap-2 rounded-lg h-10 px-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-red-600 text-sm font-bold hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                >
                    <span className="material-symbols-outlined text-[20px]">logout</span>
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
