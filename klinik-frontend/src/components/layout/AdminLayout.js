import React from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

const AdminLayout = ({ children }) => {
    return (
        <div className="bg-background-light dark:bg-background-dark font-display min-h-screen flex w-full">
            <Sidebar />
            {/* Main Content Wrapper - with margin-left to accommodate fixed Sidebar */}
            <div className="flex-1 flex flex-col ml-72 min-w-0">
                <Topbar />
                <main className="flex-1 p-8 overflow-x-hidden">
                    <div className="max-w-[1600px] w-full mx-auto space-y-8">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
