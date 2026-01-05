import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';

const PatientLayout = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    const handleLogout = () => {
        if (window.confirm('Yakin ingin keluar?')) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            navigate('/login');
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            {/* Top Navbar */}
            <nav className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-[#f0f4f4]">
                <div className="max-w-[1280px] mx-auto px-4 sm:px-10">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center gap-8">
                            <div className="flex items-center gap-3">
                                <img src="/images/logo.png" alt="Klinik Sehat" className="h-10 w-auto object-contain" />
                                <span className="text-xl font-bold leading-tight tracking-[-0.015em] text-[#111318]">
                                    Klinik Sehat
                                </span>
                            </div>
                            <div className="hidden md:flex space-x-1">
                                <NavLink
                                    to="/patient/dashboard"
                                    className={({ isActive }) =>
                                        `px-4 py-2 rounded-xl text-sm font-bold transition-colors ${isActive ? 'bg-primary text-white shadow-soft' : 'text-slate-600 hover:bg-slate-50 hover:text-primary'
                                        }`
                                    }
                                >
                                    Beranda
                                </NavLink>
                                <NavLink
                                    to="/patient/my-bookings"
                                    className={({ isActive }) =>
                                        `px-4 py-2 rounded-xl text-sm font-bold transition-colors ${isActive ? 'bg-primary text-white shadow-soft' : 'text-slate-600 hover:bg-slate-50 hover:text-primary'
                                        }`
                                    }
                                >
                                    Janji Temu
                                </NavLink>
                                <NavLink
                                    to="/patient/medical-records"
                                    className={({ isActive }) =>
                                        `px-4 py-2 rounded-xl text-sm font-bold transition-colors ${isActive ? 'bg-primary text-white shadow-soft' : 'text-slate-600 hover:bg-slate-50 hover:text-primary'
                                        }`
                                    }
                                >
                                    Rekam Medis
                                </NavLink>
                                <NavLink
                                    to="/patient/new-booking"
                                    className="px-4 py-2 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-primary transition-colors"
                                >
                                    Buat Janji
                                </NavLink>
                                <NavLink
                                    to="/patient/my-invoices"
                                    className={({ isActive }) =>
                                        `px-4 py-2 rounded-xl text-sm font-bold transition-colors ${isActive ? 'bg-primary text-white shadow-soft' : 'text-slate-600 hover:bg-slate-50 hover:text-primary'
                                        }`
                                    }
                                >
                                    Pembayaran
                                </NavLink>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="hidden md:flex flex-col items-end mr-2">
                                <span className="text-sm font-bold text-[#111318]">{user.username || 'Pasien'}</span>
                                <span className="text-xs text-slate-500 font-medium bg-slate-100 px-2 py-0.5 rounded-full">Pasien</span>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="h-10 w-10 flex items-center justify-center rounded-xl border border-slate-200 text-slate-400 hover:bg-red-50 hover:text-red-600 hover:border-red-100 transition-all"
                                title="Keluar"
                            >
                                <span className="material-symbols-outlined">logout</span>
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <Outlet />
            </main>

            <footer className="bg-white border-t border-slate-200 py-6">
                <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm">
                    &copy; {new Date().getFullYear()} Klinik Sehat. All rights reserved.
                </div>
            </footer>
        </div>
    );
};

export default PatientLayout;
