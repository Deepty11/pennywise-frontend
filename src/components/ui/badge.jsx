
const VARIANT_CLASSES = {
    income: "bg-sage-soft text-sage border-sage-border",
    expense: "bg-terracotta-soft text-terracotta border-terracotta-border",
    copper: "bg-copper-soft text-copper border-copper-border",
    amber: "bg-amber-soft text-amber border-amber-border",
    neutral: "bg-surface-muted text-ink-secondary border-line",
};

export default function Badge({
    children,
    variant = "neutral",
    className = "",
}) {
    const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.neutral;

    return (
        <span
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${variantClass} ${className}`}
        >
            {children}
        </span>
    );
}
