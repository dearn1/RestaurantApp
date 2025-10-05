import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const baseLinkClasses = 'px-3 py-2 rounded-md text-sm font-medium transition-colors';
const inactiveClasses = 'text-white/90 bg-gray-700 hover:text-white hover:bg-gray-600';
const activeClasses = 'text-white bg-gray-600 hover:bg-gray-500';

const Navigation = () => {
    const { pathname } = useLocation();

    return (
        <nav className="bg-gray-800 mb-8 shadow">
            <div className="max-w-6xl mx-auto px-4 flex items-center gap-8 h-16">
                <h1 className="text-white text-xl font-semibold tracking-wide mr-4 select-none">
                    Restaurant App
                </h1>
                <div className="flex items-center gap-4">
                    <Link
                        to="/"
                        className={`${baseLinkClasses} ${pathname === '/' ? activeClasses : inactiveClasses}`}
                    >
                        Menu
                    </Link>
                    <Link
                        to="/admin"
                        className={`${baseLinkClasses} ${pathname.startsWith('/admin') ? activeClasses : inactiveClasses}`}
                    >
                        Admin
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navigation;