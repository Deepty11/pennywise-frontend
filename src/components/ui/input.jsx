const FIELD_BASE =
    "w-full rounded-[var(--radius-control)] border border-line bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted transition-colors duration-150 focus:border-copper focus:outline-none focus:ring-2 focus:ring-copper/15 disabled:bg-surface-muted disabled:text-ink-muted disabled:cursor-not-allowed";

export function TextInput({
    label,
    id,
    name,
    hint,
    className = "",
    wrapperClassName = "",
    ...props
}) {
    const inputId = id || name;

    return (
        <div className={wrapperClassName}>
            {label && (
                <label
                    htmlFor={inputId}
                    className="mb-1.5 block text-xs font-medium text-ink-secondary"
                >
                    {label}
                </label>
            )}
            <input
                id={inputId}
                name={name}
                className={`${FIELD_BASE} ${className}`}
                {...props}
            />
            {hint && (
                <p className="mt-1 text-xs text-ink-muted">{hint}</p>
            )}
        </div>
    );
}

export function SelectInput({
    label,
    id,
    name,
    children,
    className = "",
    wrapperClassName = "",
    ...props
}) {
    const selectId = id || name;

    return (
        <div className={wrapperClassName}>
            {label && (
                <label
                    htmlFor={selectId}
                    className="mb-1.5 block text-xs font-medium text-ink-secondary"
                >
                    {label}
                </label>
            )}
            <select
                id={selectId}
                name={name}
                className={`${FIELD_BASE} cursor-pointer ${className}`}
                {...props}
            >
                {children}
            </select>
        </div>
    );
}
