// src/components/AppLayout.jsx
import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { ContentType, ContentTypeIcons } from "../utility/content_type";
import LogoutOutlined from "@mui/icons-material/LogoutOutlined";
import MenuOutlined from "@mui/icons-material/MenuOutlined";
import CloseOutlined from "@mui/icons-material/CloseOutlined";
import { useAuth } from "../context/auth_context.js";
import BrandMark from "./ui/brand_mark.jsx";

export default function AppLayout() {
    const navigate = useNavigate();
    const { logout, role } = useAuth();
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    const tabRoutes = {
        [ContentType.DASHBOARD]: "/dashboard",
        [ContentType.ANALYTICS]: "/analytics",
        [ContentType.TRANSACTIONS]: "/transactions",
        [ContentType.PROFILE]: "/profile",
    };

    const handleLogout = () => {
        setIsMobileOpen(false);
        logout();
        navigate("/sign-in", { replace: true });
    };

    return (
        <div className="flex h-screen w-full flex-col overflow-hidden bg-canvas font-sans text-ink md:flex-row">
            {/* Top Navbar (Mobile & Tablet) */}
            <header className="z-30 flex shrink-0 items-center justify-between border-b border-line bg-surface px-4 py-3 md:hidden">
                <BrandMark size="sm" />

                <button
                    type="button"
                    onClick={() => setIsMobileOpen((prev) => !prev)}
                    className="rounded-lg p-2 text-ink-secondary transition-colors hover:bg-surface-muted hover:text-ink cursor-pointer"
                    aria-label="Toggle navigation"
                >
                    {isMobileOpen ? (
                        <CloseOutlined fontSize="small" />
                    ) : (
                        <MenuOutlined fontSize="small" />
                    )}
                </button>
            </header>

            {/* Mobile Drawer Backdrop */}
            {isMobileOpen && (
                <div
                    onClick={() => setIsMobileOpen(false)}
                    className="fixed inset-0 z-40 bg-ink/40 backdrop-blur-xs md:hidden"
                    aria-hidden="true"
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-64 shrink-0 flex-col justify-between border-r border-line bg-surface px-4 py-6 transition-transform duration-200 ease-out md:static md:translate-x-0 ${
                    isMobileOpen
                        ? "translate-x-0 shadow-[var(--shadow-modal)]"
                        : "-translate-x-full"
                }`}
            >
                <div className="space-y-8">
                    {/* Brand Header */}
                    <div className="flex items-center justify-between px-2">
                        <BrandMark subtitle="Budget Companion" />

                        <button
                            type="button"
                            onClick={() => setIsMobileOpen(false)}
                            aria-label="Close navigation"
                            className="rounded-lg p-1.5 text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink md:hidden cursor-pointer"
                        >
                            <CloseOutlined fontSize="small" />
                        </button>
                    </div>

                    {/* Primary Navigation */}
                    <div className="space-y-1">
                        <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                            Workspace
                        </p>
                        <nav className="space-y-1">
                            {Object.values(ContentType).map((tabName) => {
                                const targetRoute =
                                    tabRoutes[tabName] || "/dashboard";
                                const IconComponent = ContentTypeIcons[tabName];

                                return (
                                    <NavLink
                                        key={tabName}
                                        to={targetRoute}
                                        onClick={() => setIsMobileOpen(false)}
                                        className={({ isActive }) =>
                                            `group relative flex items-center gap-3 rounded-[var(--radius-control)] px-3 py-2.5 text-sm font-medium transition-colors duration-150 ${
                                                isActive
                                                    ? "bg-copper-soft text-copper font-semibold"
                                                    : "text-ink-secondary hover:bg-surface-muted hover:text-ink"
                                            }`
                                        }
                                    >
                                        {({ isActive }) => (
                                            <>
                                                {isActive && (
                                                    <span
                                                        className="absolute left-0 top-2 bottom-2 w-0.5 rounded-r bg-copper"
                                                        aria-hidden="true"
                                                    />
                                                )}
                                                <span
                                                    className={`flex items-center transition-colors ${
                                                        isActive
                                                            ? "text-copper"
                                                            : "text-ink-muted group-hover:text-ink-secondary"
                                                    }`}
                                                >
                                                    {IconComponent && (
                                                        <IconComponent fontSize="small" />
                                                    )}
                                                </span>
                                                <span>{tabName}</span>
                                            </>
                                        )}
                                    </NavLink>
                                );
                            })}
                        </nav>
                    </div>
                </div>

                {/* Footer: Account & Logout */}
                <div className="space-y-2 border-t border-line pt-4">
                    {role && (
                        <div className="flex items-center justify-between rounded-[var(--radius-control)] bg-surface-muted px-3 py-2">
                            <span className="text-[11px] font-medium text-ink-muted">
                                Signed in
                            </span>
                            <span className="rounded-full bg-surface px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-ink-secondary border border-line">
                                {role}
                            </span>
                        </div>
                    )}

                    <button
                        type="button"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 rounded-[var(--radius-control)] px-3 py-2.5 text-sm font-medium text-ink-secondary transition-colors duration-150 hover:bg-terracotta-soft hover:text-terracotta cursor-pointer"
                    >
                        <LogoutOutlined fontSize="small" />
                        <span>Log Out</span>
                    </button>
                </div>
            </aside>

            {/* Main Scrollable Viewport */}
            <main className="flex-1 overflow-y-auto">
                <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 md:px-8 md:py-8">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
