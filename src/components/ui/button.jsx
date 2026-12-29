const VARIANT_CLASSES = {
    primary:
        "bg-copper text-white border border-transparent hover:bg-copper-hover active:bg-copper-hover shadow-[0_1px_2px_rgba(30,25,21,0.12)] focus-visible:ring-copper",
    secondary:
        "bg-surface text-ink border border-line hover:bg-surface-muted hover:border-line-strong focus-visible:ring-copper",
    ghost:
        "bg-transparent text-ink-secondary border border-transparent hover:bg-surface-muted hover:text-ink focus-visible:ring-copper",
    danger:
        "bg-terracotta-soft text-terracotta border border-terracotta-border hover:bg-terracotta hover:text-white focus-visible:ring-terracotta",
};

const SIZE_CLASSES = {
    sm: "px-3 py-1.5 text-xs gap-1.5",
    md: "px-4 py-2.5 text-sm gap-2",
    lg: "px-5 py-3 text-sm gap-2",
};

export default function Button({
    children,
    variant = "primary",
    size = "md",
    type = "button",
    fullWidth = false,
    className = "",
    ...props
}) {
    const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary;
    const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.md;

    return (
        <button
            type={type}
            className={`inline-flex items-center justify-center rounded-[var(--radius-control)] font-semibold tracking-[-0.01em] transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed ${variantClass} ${sizeClass} ${
                fullWidth ? "w-full" : ""
            } ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}
