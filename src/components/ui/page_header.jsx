export default function PageHeader({ title, subtitle, action }) {
    return (
        <div className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1">
                <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
                    {title}
                </h1>
                {subtitle && (
                    <p className="text-sm text-ink-secondary">{subtitle}</p>
                )}
            </div>
            {action && <div className="shrink-0">{action}</div>}
        </div>
    );
}
