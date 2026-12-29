export default function BrandMark({
    subtitle,
    tone = "dark",
    size = "md",
}) {
    const isLight = tone === "light";
    const iconSize = size === "sm" ? "h-8 w-8" : "h-9 w-9";
    const titleSize = size === "sm" ? "text-lg" : "text-xl";

    return (
        <div className="inline-flex items-center gap-2.5 select-none">
            <div
                className={`${iconSize} flex items-center justify-center rounded-[10px] shrink-0 ${
                    isLight
                        ? "bg-white/15 ring-1 ring-white/25 text-white backdrop-blur-xs"
                        : "bg-copper text-white shadow-[0_1px_2px_rgba(154,80,38,0.28)]"
                }`}
            >
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-5 w-5"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <path d="M9 3h6" />
                    <path d="M10 3v2.4L6.8 8.6A3 3 0 0 0 6 10.7V18a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3v-7.3a3 3 0 0 0-.8-2.1L14 5.4V3" />
                    <circle cx="12" cy="14" r="2.75" />
                </svg>
            </div>
            <div className="leading-tight">
                <span
                    className={`block font-display ${titleSize} font-semibold tracking-tight ${
                        isLight ? "text-white" : "text-ink"
                    }`}
                >
                    Pennywise
                </span>
                {subtitle && (
                    <span
                        className={`block text-[10px] font-medium uppercase tracking-[0.12em] ${
                            isLight ? "text-white/70" : "text-ink-muted"
                        }`}
                    >
                        {subtitle}
                    </span>
                )}
            </div>
        </div>
    );
}
