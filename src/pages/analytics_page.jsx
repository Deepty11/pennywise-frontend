// src/pages/analytics_page.jsx
import { useMemo } from 'react';
import {EXPENSE_CATEGORIES} from "../data/categories.jsx";

export default function AnalyticsPage({ transactions = [] }) {
    // Sample fallback data if transactions prop is not passed yet
    const sampleTransactions = [
        { category: 'Housing', amount: 18000, type: 'expense' },
        { category: 'Food', amount: 8450, type: 'expense' },
        { category: 'Utility bills', amount: 3200, type: 'expense' },
        { category: 'Health Care', amount: 1500, type: 'expense' },
        { category: 'Debt Repayment', amount: 5000, type: 'expense' },
        { category: 'Entertainment', amount: 2400, type: 'expense' },
        { category: 'Family Education', amount: 6000, type: 'expense' },
        { category: 'Transportation', amount: 3100, type: 'expense' },
        { category: 'Mobile bill', amount: 850, type: 'expense' },
        { category: 'Travel & Socializing', amount: 4200, type: 'expense' },
        { category: 'Others', amount: 950, type: 'expense' },
    ];

    const sourceData = transactions.length > 0 ? transactions : sampleTransactions;

    // Aggregate total expenses per category
    const categoryTotals = useMemo(() => {
        return sourceData.reduce((acc, curr) => {
            if (curr.type?.toLowerCase() === 'expense') {
                acc[curr.category] = (acc[curr.category] || 0) + Number(curr.amount || 0);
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
            {/* ─── HEADER SECTION ─── */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#f1eae0] pb-5">
                <div>
                    <h2 className="text-3xl font-extrabold text-[#8a2512] font-serif tracking-tight">
                        Expense Analytics
                    </h2>
                    <p className="text-sm text-gray-500 font-medium font-sans">
                        Categorized breakdown of all your recorded spending
                    </p>
                </div>

                <div className="bg-white border border-[#f1eae0] px-5 py-2.5 rounded-2xl shadow-sm">
          <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider block">
            Total Outflow
          </span>
                    <span className="text-2xl font-black text-[#8a2512]">
            ৳{totalSpent.toLocaleString()}
          </span>
                </div>
            </div>

            {/* ─── CATEGORY CARDS IN FLEXBOX WITH BOTTOM SHADOW ─── */}
            <div className="flex flex-wrap gap-5 items-stretch">
                {EXPENSE_CATEGORIES.map((cat) => {
                    const IconComponent = cat.icon;
                    const spent = categoryTotals[cat.name] || 0;
                    const percentage = totalSpent > 0 ? ((spent / totalSpent) * 100).toFixed(1) : 0;

                    return (
                        <div
                            key={cat.id}
                            className="flex-1 min-w-[240px] max-w-[320px] bg-white rounded-2xl border border-[#f1eae0] p-5 flex flex-col justify-between shadow-[0_4px_12px_rgba(78,58,36,0.08)] hover:shadow-[0_8px_18px_rgba(78,58,36,0.14)] transition-all duration-200"
                        >
                            {/* Top Row: Icon + Percentage Tag */}
                            <div className="flex items-center justify-between mb-4">
                                <div
                                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${cat.bg}`}
                                    style={{ color: cat.color }}
                                >
                                    {IconComponent && <IconComponent fontSize="medium" />}
                                </div>

                                <span className="text-xs font-bold text-gray-400 bg-gray-50 border border-gray-100 px-2 py-0.5 rounded-full">
                  {percentage}%
                </span>
                            </div>

                            {/* Bottom Content: Title and Amount */}
                            <div>
                                <h3 className="text-sm font-bold text-[#4e3a24] mb-1 truncate">
                                    {cat.name}
                                </h3>
                                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-black text-[#8a2512] tracking-tight">
                    ৳{spent.toLocaleString()}
                  </span>
                                    <span className="text-[11px] font-medium text-gray-400">
                    spent
                  </span>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}