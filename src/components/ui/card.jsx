const PADDING_CLASSES = {
    none: "",
    sm: "p-4",
    md: "p-6",
    lg: "p-6 sm:p-8",
};

export default function Card({
    children,
    padding = "md",
    className = "",
    ...props
}) {
    const paddingClass = PADDING_CLASSES[padding] ?? PADDING_CLASSES.md;

    return (
        <div
            className={`rounded-[var(--radius-card)] border border-line bg-surface shadow-[var(--shadow-card)] ${paddingClass} ${className}`}
            {...props}
        >
            {children}
        </div>
    );
}
