import { useState } from 'react';

// Monthly breakdown data structure
const MONTHLY_DATA = {
    Jan: {
        income: '$4,200.00',
        expenses: '$2,300.00',
        savings: '$1,900.00',
        categories: [
            { name: 'Food', percentage: 38, amount: '$874.00', color: 'bg-[#ff8c00]' },
            { name: 'Bills', percentage: 26, amount: '$598.00', color: 'bg-[#6b8e23]' },
            { name: 'Travel', percentage: 14, amount: '$322.00', color: 'bg-[#eba83a]' },
            { name: 'Shopping', percentage: 12, amount: '$276.00', color: 'bg-[#a0522d]' },
            { name: 'Entertainment', percentage: 10, amount: '$230.00', color: 'bg-[#bc8f8f]' },
        ],
    },
    Feb: {
        income: '$4,100.00',
        expenses: '$1,950.00',
        savings: '$2,150.00',
        categories: [
            { name: 'Food', percentage: 32, amount: '$624.00', color: 'bg-[#ff8c00]' },
            { name: 'Bills', percentage: 28, amount: '$546.00', color: 'bg-[#6b8e23]' },
            { name: 'Travel', percentage: 18, amount: '$351.00', color: 'bg-[#eba83a]' },
            { name: 'Shopping', percentage: 14, amount: '$273.00', color: 'bg-[#a0522d]' },
            { name: 'Entertainment', percentage: 8, amount: '$156.00', color: 'bg-[#bc8f8f]' },
        ],
    },
    Mar: {
        income: '$4,300.00',
        expenses: '$2,400.00',
        savings: '$1,900.00',
        categories: [
            { name: 'Food', percentage: 34, amount: '$816.00', color: 'bg-[#ff8c00]' },
            { name: 'Bills', percentage: 24, amount: '$576.00', color: 'bg-[#6b8e23]' },
            { name: 'Travel', percentage: 22, amount: '$528.00', color: 'bg-[#eba83a]' },
            { name: 'Shopping', percentage: 12, amount: '$288.00', color: 'bg-[#a0522d]' },
            { name: 'Entertainment', percentage: 8, amount: '$192.00', color: 'bg-[#bc8f8f]' },
        ],
    },
    Apr: {
        income: '$4,500.00',
        expenses: '$2,200.00',
        savings: '$2,300.00',
        categories: [
            { name: 'Food', percentage: 33, amount: '$726.00', color: 'bg-[#ff8c00]' },
            { name: 'Bills', percentage: 25, amount: '$550.00', color: 'bg-[#6b8e23]' },
            { name: 'Travel', percentage: 19, amount: '$418.00', color: 'bg-[#eba83a]' },
            { name: 'Shopping', percentage: 15, amount: '$330.00', color: 'bg-[#a0522d]' },
            { name: 'Entertainment', percentage: 8, amount: '$176.00', color: 'bg-[#bc8f8f]' },
        ],
    },
    May: {
        income: '$4,600.00',
        expenses: '$2,500.00',
        savings: '$2,100.00',
        categories: [
            { name: 'Food', percentage: 36, amount: '$900.00', color: 'bg-[#ff8c00]' },
            { name: 'Bills', percentage: 24, amount: '$600.00', color: 'bg-[#6b8e23]' },
            { name: 'Travel', percentage: 18, amount: '$450.00', color: 'bg-[#eba83a]' },
            { name: 'Shopping', percentage: 14, amount: '$350.00', color: 'bg-[#a0522d]' },
            { name: 'Entertainment', percentage: 8, amount: '$200.00', color: 'bg-[#bc8f8f]' },
        ],
    },
    Jun: {
        income: '$4,400.00',
        expenses: '$2,050.00',
        savings: '$2,350.00',
        categories: [
            { name: 'Food', percentage: 31, amount: '$635.50', color: 'bg-[#ff8c00]' },
            { name: 'Bills', percentage: 26, amount: '$533.00', color: 'bg-[#6b8e23]' },
            { name: 'Travel', percentage: 21, amount: '$430.50', color: 'bg-[#eba83a]' },
            { name: 'Shopping', percentage: 13, amount: '$266.50', color: 'bg-[#a0522d]' },
            { name: 'Entertainment', percentage: 9, amount: '$184.50', color: 'bg-[#bc8f8f]' },
        ],
    },
    Jul: {
        income: '$4,500.00',
        expenses: '$2,600.00',
        savings: '$1,900.00',
        categories: [
            { name: 'Food', percentage: 37, amount: '$962.00', color: 'bg-[#ff8c00]' },
            { name: 'Bills', percentage: 23, amount: '$598.00', color: 'bg-[#6b8e23]' },
            { name: 'Travel', percentage: 22, amount: '$572.00', color: 'bg-[#eba83a]' },
            { name: 'Shopping', percentage: 10, amount: '$260.00', color: 'bg-[#a0522d]' },
            { name: 'Entertainment', percentage: 8, amount: '$208.00', color: 'bg-[#bc8f8f]' },
        ],
    },
    Aug: {
        income: '$4,700.00',
        expenses: '$2,300.00',
        savings: '$2,400.00',
        categories: [
            { name: 'Food', percentage: 33, amount: '$759.00', color: 'bg-[#ff8c00]' },
            { name: 'Bills', percentage: 25, amount: '$575.00', color: 'bg-[#6b8e23]' },
            { name: 'Travel', percentage: 20, amount: '$460.00', color: 'bg-[#eba83a]' },
            { name: 'Shopping', percentage: 14, amount: '$322.00', color: 'bg-[#a0522d]' },
            { name: 'Entertainment', percentage: 8, amount: '$184.00', color: 'bg-[#bc8f8f]' },
        ],
    },
    Sep: {
        income: '$4,400.00',
        expenses: '$2,150.00',
        savings: '$2,250.00',
        categories: [
            { name: 'Food', percentage: 35, amount: '$752.50', color: 'bg-[#ff8c00]' },
            { name: 'Bills', percentage: 27, amount: '$580.50', color: 'bg-[#6b8e23]' },
            { name: 'Travel', percentage: 16, amount: '$344.00', color: 'bg-[#eba83a]' },
            { name: 'Shopping', percentage: 14, amount: '$301.00', color: 'bg-[#a0522d]' },
            { name: 'Entertainment', percentage: 8, amount: '$172.00', color: 'bg-[#bc8f8f]' },
        ],
    },
    Oct: {
        income: '$4,800.00',
        expenses: '$2,450.00',
        savings: '$2,350.00',
        categories: [
            { name: 'Food', percentage: 34, amount: '$833.00', color: 'bg-[#ff8c00]' },
            { name: 'Bills', percentage: 24, amount: '$588.00', color: 'bg-[#6b8e23]' },
            { name: 'Travel', percentage: 18, amount: '$441.00', color: 'bg-[#eba83a]' },
            { name: 'Shopping', percentage: 16, amount: '$392.00', color: 'bg-[#a0522d]' },
            { name: 'Entertainment', percentage: 8, amount: '$196.00', color: 'bg-[#bc8f8f]' },
        ],
    },
    Nov: {
        income: '$4,600.00',
        expenses: '$2,250.00',
        savings: '$2,350.00',
        categories: [
            { name: 'Food', percentage: 33, amount: '$742.50', color: 'bg-[#ff8c00]' },
            { name: 'Bills', percentage: 26, amount: '$585.00', color: 'bg-[#6b8e23]' },
            { name: 'Travel', percentage: 17, amount: '$382.50', color: 'bg-[#eba83a]' },
            { name: 'Shopping', percentage: 16, amount: '$360.00', color: 'bg-[#a0522d]' },
            { name: 'Entertainment', percentage: 8, amount: '$180.00', color: 'bg-[#bc8f8f]' },
        ],
    },
    Dec: {
        income: '$4,500.00',
        expenses: '$2,100.00',
        savings: '$2,400.00',
        categories: [
            { name: 'Food', percentage: 35, amount: '$735.00', color: 'bg-[#ff8c00]' },
            { name: 'Bills', percentage: 25, amount: '$525.00', color: 'bg-[#6b8e23]' },
            { name: 'Travel', percentage: 20, amount: '$420.00', color: 'bg-[#eba83a]' },
            { name: 'Shopping', percentage: 12, amount: '$252.00', color: 'bg-[#a0522d]' },
            { name: 'Entertainment', percentage: 8, amount: '$168.00', color: 'bg-[#bc8f8f]' },
        ],
    },
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export default function DashboardPage() {
    const [selectedMonth, setSelectedMonth] = useState('Dec');
    const activeData = MONTHLY_DATA[selectedMonth] || MONTHLY_DATA['Dec'];

    return (
        <div className="space-y-6">
            {/* ─── HEADER ─── */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-extrabold text-[#8a2512] font-serif tracking-tight">
                        Welcome Back, User!
                    </h2>
                    <p className="text-sm text-gray-500 font-medium font-sans">
                        Showing financial summary for {selectedMonth} 2026
                    </p>
                </div>
            </div>

            {/* ─── CENTERED MONTH CHIPS WITHOUT WHITE BOX ─── */}
            <div className="w-full overflow-x-auto scrollbar-none py-1">
                <div className="flex items-center gap-2 min-w-max md:justify-center lg:justify-center">
                    {MONTHS.map((month) => {
                        const isSelected = selectedMonth === month;
                        return (
                            <button
                                key={month}
                                type="button"
                                onClick={() => setSelectedMonth(month)}
                                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-150 cursor-pointer ${
                                    isSelected
                                        ? 'bg-[#8a2512] text-white shadow-md shadow-[#8a2512]/20 border border-[#8a2512] scale-105'
                                        : 'bg-[#f7efe3] text-[#5c3e21] hover:bg-[#ebdcc8] hover:text-[#8a2512] border border-[#dfceba] shadow-xs'
                                }`}
                            >
                                {month}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* ─── SUMMARY CARDS ─── */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-[#f1eae0] shadow-sm flex flex-col justify-between h-40">
                    <div className="flex justify-between items-start">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Monthly Income
            </span>
                        <span className="text-xl text-[#ff8c00] font-bold">✨</span>
                    </div>
                    <div>
                        <div className="text-3xl font-black text-[#4e3a24] tracking-tight flex items-baseline">
                            {activeData.income}
                            <span className="ml-1.5 text-sm font-bold text-green-600">↑</span>
                        </div>
                        <span className="inline-block mt-2 text-[11px] font-semibold bg-[#fff0db] text-[#ff8c00] px-2.5 py-0.5 rounded-full">
              active income ({selectedMonth})
            </span>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-[#f1eae0] shadow-sm flex flex-col justify-between h-40">
                    <div className="flex justify-between items-start">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Monthly Expenses
            </span>
                        <span className="text-xl text-orange-400 font-bold">✨</span>
                    </div>
                    <div>
                        <div className="text-3xl font-black text-[#4e3a24] tracking-tight flex items-baseline">
                            {activeData.expenses}
                            <span className="ml-1.5 text-sm font-bold text-red-500">↓</span>
                        </div>
                        <span className="inline-block mt-2 text-[11px] font-semibold bg-red-50 text-red-600 px-2.5 py-0.5 rounded-full">
              outflow ({selectedMonth})
            </span>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-[#f1eae0] shadow-sm flex flex-col justify-between h-40">
                    <div className="flex justify-between items-start">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Savings
            </span>
                        <span className="text-xl text-[#eba83a] font-bold">✨</span>
                    </div>
                    <div>
                        <div className="text-3xl font-black text-[#4e3a24] tracking-tight flex items-baseline">
                            {activeData.savings}
                            <span className="ml-2 font-bold text-lg">🌱</span>
                        </div>
                        <span className="inline-block mt-2 text-[11px] font-semibold bg-[#f0f4ea] text-[#6b8e23] px-2.5 py-0.5 rounded-full">
              net saved ({selectedMonth})
            </span>
                    </div>
                </div>
            </div>

            {/* ─── SPENDING BREAKDOWN ─── */}
            <div className="bg-white p-6 rounded-2xl border border-[#f1eae0] shadow-sm">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold text-[#8a2512] font-serif">
                        Spending Breakdown
                    </h3>
                    <span className="text-xs font-bold text-gray-400 bg-gray-50 border border-gray-100 px-2.5 py-1 rounded-full">
            {selectedMonth} Breakdown
          </span>
                </div>

                <div className="space-y-5">
                    {activeData.categories.map((c) => (
                        <div key={c.name} className="space-y-1">
                            <div className="flex justify-between text-xs font-semibold text-gray-700">
                <span className="flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full ${c.color}`}></span>
                  <span>{c.name}</span>
                </span>
                                <span className="text-gray-500">
                  {c.amount} ({c.percentage}%)
                </span>
                            </div>
                            <div className="w-full bg-[#f6f2eb] h-3.5 rounded-full overflow-hidden">
                                <div
                                    className={`h-full ${c.color} rounded-full transition-all duration-500`}
                                    style={{ width: `${c.percentage}%` }}
                                ></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}