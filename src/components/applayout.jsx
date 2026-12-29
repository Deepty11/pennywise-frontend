// src/components/AppLayout.jsx
import { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { ContentType, ContentTypeIcons } from '../utility/content_type';
import { LogoutOutlined, MenuOutlined } from '@mui/icons-material';
import CloseOutlined from '@mui/icons-material/CloseOutlined'
import { useAuth } from '../context/auth_context.js';

export default function AppLayout() {
    const navigate = useNavigate();
    const location = useLocation();
    const { logout } = useAuth();
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    const tabRoutes = {
        [ContentType.DASHBOARD]: '/dashboard',
        [ContentType.ANALYTICS]: '/analytics',
        [ContentType.TRANSACTIONS]: '/transactions',
        [ContentType.PROFILE]: '/profile',
    };

    const handleNavClick = (route) => {
        navigate(route);
        setIsMobileOpen(false); // Closes sidebar on mobile upon navigation
    };

    return (
        <div className="h-screen w-full flex flex-col md:flex-row bg-[#faf7f2] font-sans text-[#4e3a24] overflow-hidden">

            {/* ─── 1. TOP NAVBAR (Compact screens only: < 768px) ─── */}
            <header className="md:hidden flex items-center justify-between px-4 py-3 bg-[#fef9f1] border-b border-[#f1eae0] shrink-0 z-30">
                <div className="flex items-center space-x-2.5">
                    <div className="relative w-7 h-9 border-2 border-[#825c34] rounded-xl bg-white flex flex-col justify-end p-0.5 overflow-hidden shadow-xs">
                        <img
                            src="/coin_jar.jpeg"
                            alt="Coin Jar"
                            className="w-full h-full object-contain"
                        />
                    </div>
                    <span className="text-lg font-bold tracking-tight text-[#8a2512] font-serif">
            Pennywise
          </span>
                </div>

                {/* Hamburger Toggle Button */}
                <button
                    type="button"
                    onClick={() => setIsMobileOpen((prev) => !prev)}
                    className="p-2 rounded-xl text-gray-600 hover:bg-[#ffe8ce] hover:text-[#8a2512] transition-colors cursor-pointer"
                    aria-label="Toggle navigation"
                >
                    {isMobileOpen ? <CloseOutlined fontSize="small" /> : <MenuOutlined fontSize="small" />}
                </button>
            </header>

            {/* ─── 2. BACKDROP OVERLAY (Compact screens only) ─── */}
            {isMobileOpen && (
                <div
                    onClick={() => setIsMobileOpen(false)}
                    className="fixed inset-0 bg-black/40 backdrop-blur-xs z-40 md:hidden transition-opacity"
                />
            )}

            {/* ─── 3. SIDEBAR (Collapsible Drawer on mobile, Static on desktop) ─── */}
            <aside
                className={`
          fixed md:static inset-y-0 left-0 z-50
          w-64 bg-[#fef9f1] border-r border-[#f1eae0]
          flex flex-col justify-between p-6 shrink-0
          transition-transform duration-300 ease-in-out
          ${isMobileOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full md:translate-x-0'}
        `}
            >
                <div>
                    {/* Brand header inside sidebar */}
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center space-x-3">
                            <div className="relative w-8 h-10 border-2 border-[#825c34] rounded-xl bg-white flex flex-col justify-end p-0.5 overflow-hidden shadow-sm">
                                <img
                                    src="/coin_jar.jpeg"
                                    alt="Coin Jar"
                                    className="w-full h-full object-contain"
                                />
                            </div>
                            <div>
                                <h1 className="text-xl font-bold tracking-tight text-[#8a2512] font-serif">Pennywise</h1>
                                <p className="text-[10px] text-gray-400 font-medium tracking-wide">YOUR BUDGET COMPANION</p>
                            </div>
                        </div>

                        {/* Mobile-only Close (X) button inside the open drawer */}
                        <button
                            type="button"
                            onClick={() => setIsMobileOpen(false)}
                            className="md:hidden p-1.5 text-gray-400 hover:text-[#8a2512] rounded-lg transition cursor-pointer"
                        >
                            <CloseOutlined fontSize="small" />
                        </button>
                    </div>

                    {/* Navigation Links */}
                    <nav className="space-y-1.5">
                        {Object.values(ContentType).map((tabName) => {
                            const targetRoute = tabRoutes[tabName] || '/dashboard';
                            const isActive = location.pathname === targetRoute;
                            const IconComponent = ContentTypeIcons[tabName];

                            return (
                                <button
                                    key={tabName}
                                    type="button"
                                    onClick={() => handleNavClick(targetRoute)}
                                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl font-semibold transition-all duration-150 cursor-pointer ${
                                        isActive
                                            ? 'bg-[#ffe8ce] text-[#8a2512] shadow-sm'
                                            : 'text-gray-500 hover:bg-[#fff3e4] hover:text-[#8a2512]'
                                    }`}
                                >
                  <span className={`flex items-center ${isActive ? 'text-[#ff8c00]' : 'text-gray-400'}`}>
                    {IconComponent && <IconComponent fontSize="small" />}
                  </span>
                                    <span className="text-sm">{tabName}</span>
                                </button>
                            );
                        })}
                    </nav>
                </div>

                {/* Log Out */}
                <button
                    type="button"
                    onClick={() => {
                        setIsMobileOpen(false);
                        logout();
                        navigate('/sign-in', { replace: true });
                    }}
                    className="flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-red-50 hover:text-red-700 font-semibold transition duration-150 cursor-pointer"
                >
                    <LogoutOutlined />
                    <span className="text-sm">Log Out</span>
                </button>
            </aside>

            {/* ─── 4. MAIN SCROLLABLE CONTENT ─── */}
            <main className="flex-1 p-4 sm:p-6 md:p-8 overflow-y-auto max-w-6xl mx-auto w-full">
                <Outlet />
            </main>

        </div>
    );
}