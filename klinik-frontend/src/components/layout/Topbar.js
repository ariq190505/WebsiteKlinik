import React from 'react';

const Topbar = () => {
    const user = JSON.parse(localStorage.getItem('user')) || { username: 'Admin' };

    return (
        <header className="h-16 bg-white dark:bg-[#1a202c] border-b border-[#e5e7eb] dark:border-[#2d3748] flex items-center justify-end px-8 sticky top-0 z-10 w-full">
            <div className="flex items-center gap-4">
                <div className="text-right hidden sm:block">
                    <p className="text-sm font-bold text-slate-800 dark:text-white">Halo, {user.username}</p>
                    <p className="text-xs text-slate-500">Administrator</p>
                </div>
                <button className="relative p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
                    <span className="material-symbols-outlined">notifications</span>
                    <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full border-2 border-white dark:border-[#1a202c]"></span>
                </button>
                <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold border border-slate-200 dark:border-slate-700">
                    {user.username.charAt(0).toUpperCase()}
                </div>
            </div>
        </header>
    );
};

export default Topbar;
