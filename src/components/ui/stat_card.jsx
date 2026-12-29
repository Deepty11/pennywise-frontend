import Card from "./card.jsx";
import Badge from "./badge.jsx";

const TONE_STYLES = {
    income: {
        iconBg: "bg-sage-soft text-sage",
        badge: "income",
        trend: "text-sage",
    },
    expense: {
        iconBg: "bg-terracotta-soft text-terracotta",
        badge: "expense",
        trend: "text-terracotta",
    },
    copper: {
        iconBg: "bg-copper-soft text-copper",
        badge: "copper",
        trend: "text-copper",
    },
    amber: {
        iconBg: "bg-amber-soft text-amber",
        badge: "amber",
        trend: "text-amber",
    },
};

export default function StatCard({
    label,
    value,
    badge,
    icon: Icon,
    trendSymbol,
    tone = "copper",
}) {
    const styles = TONE_STYLES[tone] || TONE_STYLES.copper;

    return (
        <Card className="flex flex-col justify-between gap-5 transition-shadow duration-200 hover:shadow-[var(--shadow-elevated)]">
            <div className="flex items-start justify-between gap-3">
                <span className="text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
                    {label}
                </span>
                {Icon && (
                    <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] ${styles.iconBg}`}
                    >
                        <Icon fontSize="small" />
                    </div>
                )}
            </div>

            <div className="space-y-2.5">
                <div className="flex items-baseline gap-2">
                    <span className="font-sans text-[1.75rem] font-bold leading-none tracking-tight text-ink tabular-nums">
                        {value}
                    </span>
                    {trendSymbol && (
                        <span className={`text-sm font-semibold ${styles.trend}`}>
                            {trendSymbol}
                        </span>
                    )}
                </div>
                {badge && <Badge variant={styles.badge}>{badge}</Badge>}
            </div>
        </Card>
    );
}
