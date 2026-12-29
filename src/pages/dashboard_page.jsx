import { useState } from "react";
import TrendingUpOutlinedIcon from "@mui/icons-material/TrendingUpOutlined";
import TrendingDownOutlinedIcon from "@mui/icons-material/TrendingDownOutlined";
import SavingsOutlinedIcon from "@mui/icons-material/SavingsOutlined";
import PageHeader from "../components/ui/page_header.jsx";
import StatCard from "../components/ui/stat_card.jsx";
import Card from "../components/ui/card.jsx";
import Badge from "../components/ui/badge.jsx";

// Monthly breakdown data structure
const MONTHLY_DATA = {
    Jan: {
        income: "$4,200.00",
        expenses: "$2,300.00",
        savings: "$1,900.00",
        categories: [
            { name: "Food", percentage: 38, amount: "$874.00", color: "bg-[#ff8c00]" },
            { name: "Bills", percentage: 26, amount: "$598.00", color: "bg-[#6b8e23]" },
            { name: "Travel", percentage: 14, amount: "$322.00", color: "bg-[#eba83a]" },
            { name: "Shopping", percentage: 12, amount: "$276.00", color: "bg-[#a0522d]" },
            { name: "Entertainment", percentage: 10, amount: "$230.00", color: "bg-[#bc8f8f]" },
        ],
    },
    Feb: {
        income: "$4,100.00",
        expenses: "$1,950.00",
        savings: "$2,150.00",
        categories: [
            { name: "Food", percentage: 32, amount: "$624.00", color: "bg-[#ff8c00]" },
            { name: "Bills", percentage: 28, amount: "$546.00", color: "bg-[#6b8e23]" },
            { name: "Travel", percentage: 18, amount: "$351.00", color: "bg-[#eba83a]" },
            { name: "Shopping", percentage: 14, amount: "$273.00", color: "bg-[#a0522d]" },
            { name: "Entertainment", percentage: 8, amount: "$156.00", color: "bg-[#bc8f8f]" },
        ],
    },
    Mar: {
        income: "$4,300.00",
        expenses: "$2,400.00",
        savings: "$1,900.00",
        categories: [
            { name: "Food", percentage: 34, amount: "$816.00", color: "bg-[#ff8c00]" },
            { name: "Bills", percentage: 24, amount: "$576.00", color: "bg-[#6b8e23]" },
            { name: "Travel", percentage: 22, amount: "$528.00", color: "bg-[#eba83a]" },
            { name: "Shopping", percentage: 12, amount: "$288.00", color: "bg-[#a0522d]" },
            { name: "Entertainment", percentage: 8, amount: "$192.00", color: "bg-[#bc8f8f]" },
        ],
    },
    Apr: {
        income: "$4,500.00",
        expenses: "$2,200.00",
        savings: "$2,300.00",
        categories: [
            { name: "Food", percentage: 33, amount: "$726.00", color: "bg-[#ff8c00]" },
            { name: "Bills", percentage: 25, amount: "$550.00", color: "bg-[#6b8e23]" },
            { name: "Travel", percentage: 19, amount: "$418.00", color: "bg-[#eba83a]" },
            { name: "Shopping", percentage: 15, amount: "$330.00", color: "bg-[#a0522d]" },
            { name: "Entertainment", percentage: 8, amount: "$176.00", color: "bg-[#bc8f8f]" },
        ],
    },
    May: {
        income: "$4,600.00",
        expenses: "$2,500.00",
        savings: "$2,100.00",
        categories: [
            { name: "Food", percentage: 36, amount: "$900.00", color: "bg-[#ff8c00]" },
            { name: "Bills", percentage: 24, amount: "$600.00", color: "bg-[#6b8e23]" },
            { name: "Travel", percentage: 18, amount: "$450.00", color: "bg-[#eba83a]" },
            { name: "Shopping", percentage: 14, amount: "$350.00", color: "bg-[#a0522d]" },
            { name: "Entertainment", percentage: 8, amount: "$200.00", color: "bg-[#bc8f8f]" },
        ],
    },
    Jun: {
        income: "$4,400.00",
        expenses: "$2,050.00",
        savings: "$2,350.00",
        categories: [
            { name: "Food", percentage: 31, amount: "$635.50", color: "bg-[#ff8c00]" },
            { name: "Bills", percentage: 26, amount: "$533.00", color: "bg-[#6b8e23]" },
            { name: "Travel", percentage: 21, amount: "$430.50", color: "bg-[#eba83a]" },
            { name: "Shopping", percentage: 13, amount: "$266.50", color: "bg-[#a0522d]" },
            { name: "Entertainment", percentage: 9, amount: "$184.50", color: "bg-[#bc8f8f]" },
        ],
    },
    Jul: {
        income: "$4,500.00",
        expenses: "$2,600.00",
        savings: "$1,900.00",
        categories: [
            { name: "Food", percentage: 37, amount: "$962.00", color: "bg-[#ff8c00]" },
            { name: "Bills", percentage: 23, amount: "$598.00", color: "bg-[#6b8e23]" },
            { name: "Travel", percentage: 22, amount: "$572.00", color: "bg-[#eba83a]" },
            { name: "Shopping", percentage: 10, amount: "$260.00", color: "bg-[#a0522d]" },
            { name: "Entertainment", percentage: 8, amount: "$208.00", color: "bg-[#bc8f8f]" },
        ],
    },
    Aug: {
        income: "$4,700.00",
        expenses: "$2,300.00",
        savings: "$2,400.00",
        categories: [
            { name: "Food", percentage: 33, amount: "$759.00", color: "bg-[#ff8c00]" },
            { name: "Bills", percentage: 25, amount: "$575.00", color: "bg-[#6b8e23]" },
            { name: "Travel", percentage: 20, amount: "$460.00", color: "bg-[#eba83a]" },
            { name: "Shopping", percentage: 14, amount: "$322.00", color: "bg-[#a0522d]" },
            { name: "Entertainment", percentage: 8, amount: "$184.00", color: "bg-[#bc8f8f]" },
        ],
    },
    Sep: {
        income: "$4,400.00",
        expenses: "$2,150.00",
        savings: "$2,250.00",
        categories: [
            { name: "Food", percentage: 35, amount: "$752.50", color: "bg-[#ff8c00]" },
            { name: "Bills", percentage: 27, amount: "$580.50", color: "bg-[#6b8e23]" },
            { name: "Travel", percentage: 16, amount: "$344.00", color: "bg-[#eba83a]" },
            { name: "Shopping", percentage: 14, amount: "$301.00", color: "bg-[#a0522d]" },
            { name: "Entertainment", percentage: 8, amount: "$172.00", color: "bg-[#bc8f8f]" },
        ],
    },
    Oct: {
        income: "$4,800.00",
        expenses: "$2,450.00",
        savings: "$2,350.00",
        categories: [
            { name: "Food", percentage: 34, amount: "$833.00", color: "bg-[#ff8c00]" },
            { name: "Bills", percentage: 24, amount: "$588.00", color: "bg-[#6b8e23]" },
            { name: "Travel", percentage: 18, amount: "$441.00", color: "bg-[#eba83a]" },
            { name: "Shopping", percentage: 16, amount: "$392.00", color: "bg-[#a0522d]" },
            { name: "Entertainment", percentage: 8, amount: "$196.00", color: "bg-[#bc8f8f]" },
        ],
    },
    Nov: {
        income: "$4,600.00",
        expenses: "$2,250.00",
        savings: "$2,350.00",
        categories: [
            { name: "Food", percentage: 33, amount: "$742.50", color: "bg-[#ff8c00]" },
            { name: "Bills", percentage: 26, amount: "$585.00", color: "bg-[#6b8e23]" },
            { name: "Travel", percentage: 17, amount: "$382.50", color: "bg-[#eba83a]" },
            { name: "Shopping", percentage: 16, amount: "$360.00", color: "bg-[#a0522d]" },
            { name: "Entertainment", percentage: 8, amount: "$180.00", color: "bg-[#bc8f8f]" },
        ],
    },
    Dec: {
        income: "$4,500.00",
        expenses: "$2,100.00",
        savings: "$2,400.00",
        categories: [
            { name: "Food", percentage: 35, amount: "$735.00", color: "bg-[#ff8c00]" },
            { name: "Bills", percentage: 25, amount: "$525.00", color: "bg-[#6b8e23]" },
            { name: "Travel", percentage: 20, amount: "$420.00", color: "bg-[#eba83a]" },
            { name: "Shopping", percentage: 12, amount: "$252.00", color: "bg-[#a0522d]" },
            { name: "Entertainment", percentage: 8, amount: "$168.00", color: "bg-[#bc8f8f]" },
        ],
    },
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function DashboardPage() {
    const [selectedMonth, setSelectedMonth] = useState("Dec");
    const activeData = MONTHLY_DATA[selectedMonth] || MONTHLY_DATA["Dec"];

    return (
        <div className="space-y-6">
            <PageHeader
                title="Welcome Back, User!"
                subtitle={`Showing financial summary for ${selectedMonth} 2026`}
                action={<Badge variant="copper">{selectedMonth} 2026</Badge>}
            />

            {/* Month Selector Bar */}
            <div className="w-full overflow-x-auto scrollbar-none">
                <div className="inline-flex min-w-full items-center gap-1 rounded-[var(--radius-control)] border border-line bg-surface-muted p-1 md:min-w-0">
                    {MONTHS.map((month) => {
                        const isSelected = selectedMonth === month;
                        return (
                            <button
                                key={month}
                                type="button"
                                onClick={() => setSelectedMonth(month)}
                                aria-pressed={isSelected}
                                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap ${
                                    isSelected
                                        ? "bg-surface text-copper shadow-[var(--shadow-card)] ring-1 ring-line"
                                        : "text-ink-secondary hover:text-ink"
                                }`}
                            >
                                {month}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Summary Stat Cards */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                <StatCard
                    label="Monthly Income"
                    value={activeData.income}
                    badge={`Active income · ${selectedMonth}`}
                    icon={TrendingUpOutlinedIcon}
                    trendSymbol="↑"
                    tone="income"
                />
                <StatCard
                    label="Monthly Expenses"
                    value={activeData.expenses}
                    badge={`Outflow · ${selectedMonth}`}
                    icon={TrendingDownOutlinedIcon}
                    trendSymbol="↓"
                    tone="expense"
                />
                <StatCard
                    label="Savings"
                    value={activeData.savings}
                    badge={`Net saved · ${selectedMonth}`}
                    icon={SavingsOutlinedIcon}
                    tone="copper"
                />
            </div>

            {/* Spending Breakdown */}
            <Card padding="lg">
                <div className="mb-6 flex items-center justify-between gap-3">
                    <div>
                        <h2 className="font-display text-lg font-semibold tracking-tight text-ink">
                            Spending Breakdown
                        </h2>
                        <p className="mt-0.5 text-xs text-ink-muted">
                            Distribution across top categories for {selectedMonth}
                        </p>
                    </div>
                    <Badge variant="neutral">{selectedMonth} Breakdown</Badge>
                </div>

                <div className="space-y-5">
                    {activeData.categories.map((c) => (
                        <div key={c.name} className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                                <span className="flex items-center gap-2.5 font-medium text-ink">
                                    <span
                                        className={`h-2.5 w-2.5 shrink-0 rounded-full ${c.color}`}
                                        aria-hidden="true"
                                    />
                                    <span>{c.name}</span>
                                </span>
                                <span className="flex items-center gap-2 tabular-nums">
                                    <span className="font-semibold text-ink">{c.amount}</span>
                                    <span className="w-10 text-right text-xs font-medium text-ink-muted">
                                        {c.percentage}%
                                    </span>
                                </span>
                            </div>
                            <div className="h-2 w-full overflow-hidden rounded-full bg-surface-muted">
                                <div
                                    className={`h-full ${c.color} rounded-full transition-all duration-500`}
                                    style={{ width: `${c.percentage}%` }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    );
}
