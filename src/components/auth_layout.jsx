import BrandMark from "./ui/brand_mark.jsx";

export default function AuthLayout({ title, subtitle, footer, children }) {
    return (
        <div className="min-h-screen w-full bg-canvas flex flex-col lg:flex-row">
            {/* Left Editorial Image Panel */}
            <aside className="relative hidden lg:flex lg:w-[48%] xl:w-[52%] overflow-hidden bg-ink">
                <img
                    src="/real_coin_jar.jpeg"
                    alt="Glass jar filled with coins on a sunlit wooden table"
                    className="absolute inset-0 h-full w-full object-cover object-center"
                />
                <div
                    className="absolute inset-0 bg-gradient-to-t from-[#1E1915]/85 via-[#1E1915]/30 to-[#1E1915]/25"
                    aria-hidden="true"
                />

                <div className="relative z-10 flex w-full flex-col justify-between p-10 xl:p-14">
                    <BrandMark tone="light" />

                    <div className="max-w-md space-y-3">
                        <p className="font-display text-3xl xl:text-4xl font-medium leading-[1.15] tracking-tight text-white">
                            Quiet clarity for every coin you earn and save.
                        </p>
                        <p className="text-sm leading-relaxed text-white/75">
                            Track daily spending, review monthly categories, and build
                            steadier financial habits in one calm workspace.
                        </p>
                    </div>
                </div>
            </aside>

            {/* Right Form Column */}
            <main className="flex flex-1 flex-col items-center justify-center px-5 py-10 sm:px-8">
                {/* Compact mobile brand banner using real_coin_jar.jpeg */}
                <div className="mb-8 w-full max-w-md lg:hidden">
                    <div className="relative h-36 overflow-hidden rounded-[var(--radius-card)] border border-line bg-ink shadow-[var(--shadow-card)]">
                        <img
                            src="/real_coin_jar.jpeg"
                            alt="Glass jar filled with coins on a sunlit wooden table"
                            className="h-full w-full object-cover object-center"
                        />
                        <div
                            className="absolute inset-0 bg-gradient-to-t from-[#1E1915]/80 via-[#1E1915]/35 to-transparent"
                            aria-hidden="true"
                        />
                        <div className="absolute bottom-4 left-4">
                            <BrandMark tone="light" size="sm" />
                        </div>
                    </div>
                </div>

                <div className="w-full max-w-md rounded-[var(--radius-card)] border border-line bg-surface p-7 sm:p-9 shadow-[var(--shadow-elevated)]">
                    <header className="mb-7 space-y-1.5">
                        <h1 className="font-display text-2xl sm:text-[1.85rem] font-semibold tracking-tight text-ink">
                            {title}
                        </h1>
                        {subtitle && (
                            <p className="text-sm text-ink-secondary">{subtitle}</p>
                        )}
                    </header>

                    {children}

                    {footer && (
                        <div className="mt-6 border-t border-line pt-5 text-center text-sm text-ink-secondary">
                            {footer}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
