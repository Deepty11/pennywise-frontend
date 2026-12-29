// src/pages/analytics_page.jsx
import { useMemo } from "react";
import { EXPENSE_CATEGORIES } from "../data/categories.jsx";
import PageHeader from "../components/ui/page_header.jsx";
import Card from "../components/ui/card.jsx";
import Badge from "../components/ui/badge.jsx";

export default function AnalyticsPage({ transactions = [] }) {
    // Sample fallback data if transactions prop is not passed yet
    const sampleTransactions = [
        { category: "Housing", amount: 18000, type: "expense" },
        { category: "Food", amount: 8450, type: "expense" },
        { category: "Utility bills", amount: 3200, type: "expense" },
        { category: "Health Care", amount: 1500, type: "expense" },
        { category: "Debt Repayment", amount: 5000, type: "expense" },
        { category: "Entertainment", amount: 2400, type: "expense" },
        { category: "Family Education", amount: 6000, type: "expense" },
        { category: "Transportation", amount: 3100, type: "expense" },
        { category: "Mobile bill", amount: 850, type: "expense" },
        { category: "Travel & Socializing", amount: 4200, type: "expense" },
        { category: "Others", amount: 950, type: "expense" },
    ];

    const sourceData = transactions.length > 0 ? transactions : sampleTransactions;

    // Aggregate total expenses per category
    const categoryTotals = useMemo(() => {
        return sourceData.reduce((acc, curr) => {
            if (curr.type?.toLowerCase() === "expense") {
                acc[curr.category] =
                    (acc[curr.category] || 0) + Number(curr.amount || 0);
            }
            return acc;
        }, {});
    }, [sourceData]);

    // Overall total spent across all categories
    const totalSpent = useMemo(() => {
        return Object.values(categoryTotals).reduce((sum, amt) => sum + amt, 0);
    }, [categoryTotals]);

    return (
        <div className="space-y-6">
            <PageHeader
                title="Expense Analytics"
                subtitle="Categorized breakdown of all your recorded spending"
                action={
                    <Card padding="sm" className="min-w-44 bg-surface">
                        <span className="block text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                            Total Outflow
                        </span>
                        <span className="mt-1 block text-2xl font-bold tracking-tight text-ink tabular-nums">
                            ৳{totalSpent.toLocaleString()}
                        </span>
                    </Card>
                }
            />

            {/* Category Cards Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {EXPENSE_CATEGORIES.map((cat) => {
                    const IconComponent = cat.icon;
                    const spent = categoryTotals[cat.name] || 0;
                    const percentage =
                        totalSpent > 0 ? ((spent / totalSpent) * 100).toFixed(1) : 0;

                    return (
                        <Card
                            key={cat.id}
                            padding="md"
                            className="flex flex-col justify-between gap-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-elevated)]"
                        >
                            <div className="flex items-center justify-between gap-3">
                                <div
                                    className={`flex h-10 w-10 items-center justify-center rounded-[10px] ${cat.bg}`}
                                    style={{ color: cat.color }}
                                >
                                    {IconComponent && <IconComponent fontSize="small" />}
                                </div>
                                <Badge variant="neutral" className="tabular-nums">
                                    {percentage}%
                                </Badge>
                            </div>

                            <div className="space-y-3">
                                <div>
                                    <h3 className="truncate text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
                                        {cat.name}
                                    </h3>
                                    <div className="mt-1 flex items-baseline gap-1.5">
                                        <span className="text-2xl font-bold tracking-tight text-ink tabular-nums">
                                            ৳{spent.toLocaleString()}
                                        </span>
                                        <span className="text-xs font-medium text-ink-muted">
                                            spent
                                        </span>
                                    </div>
                                </div>

                                <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-muted">
                                    <div
                                        className="h-full rounded-full transition-all duration-500"
                                        style={{
                                            width: `${Math.min(Number(percentage), 100)}%`,
                                            backgroundColor: cat.color,
                                        }}
                                    />
                                </div>
                            </div>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
}
