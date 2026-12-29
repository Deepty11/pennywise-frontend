const Loader = ({ message }) => {
    return (
        <div
            role="status"
            aria-live="polite"
            aria-busy="true"
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-ink/40 backdrop-blur-xs"
        >
            <div className="flex flex-col items-center gap-3.5 rounded-[var(--radius-card)] border border-line bg-surface px-7 py-6 shadow-[var(--shadow-modal)]">
                <svg
                    className="h-8 w-8 animate-spin text-copper"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                >
                    <circle
                        className="opacity-20"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="3.5"
                    />
                    <path
                        className="opacity-90"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v3.5a4.5 4.5 0 00-4.5 4.5H4z"
                    />
                </svg>
                {message && (
                    <span className="text-sm font-medium tracking-tight text-ink">
                        {message}
                    </span>
                )}
            </div>
        </div>
    );
};

export default Loader;
