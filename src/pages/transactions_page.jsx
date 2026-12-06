import { useState, useMemo } from 'react';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlined';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutlined';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import FilterAltOffOutlinedIcon from '@mui/icons-material/FilterAltOffOutlined';
import ArrowForwardOutlinedIcon from '@mui/icons-material/ArrowForwardOutlined';
import { EXPENSE_CATEGORIES } from '../data/categories.jsx';

// Default schema format
const defaultTransactionState = {
    id: '',
    title: '',
    date: new Date().toISOString().split('T')[0], // Defaults to today (YYYY-MM-DD)
    type: 'expense', // 'deposit' or 'expense'
    amount: 0,
    currency: 'BDT',
    account: 'Cash',
    category: 'Food',
    payee: '',
    description: '',
};

const TransactionsPage = () => {
    // Sample initial transactions across different dates
    const [transactions, setTransactions] = useState([
        {
            ...defaultTransactionState,
            id: 'tx-1',
            title: 'Monthly Salary',
            date: '2026-12-01',
            type: 'deposit',
            amount: 45000,
            category: 'Others',
        },
        {
            ...defaultTransactionState,
            id: 'tx-2',
            title: 'Grocery Mart',
            date: '2026-12-03',
            type: 'expense',
            amount: 3200,
            category: 'Food',
        },
        {
            ...defaultTransactionState,
            id: 'tx-3',
            title: 'Electricity Bill',
            date: '2026-12-05',
            type: 'expense',
            amount: 1450,
            category: 'Utility bills',
        },
        {
            ...defaultTransactionState,
            id: 'tx-4',
            title: 'Internet & WiFi',
            date: '2026-11-28',
            type: 'expense',
            amount: 1200,
            category: 'Utility bills',
        },
    ]);

    // Date Range filter states (YYYY-MM-DD)
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    // Form modal/drawer state
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState(defaultTransactionState);

    // Filter transactions between startDate and endDate (inclusive)
    const filteredTransactions = useMemo(() => {
        return transactions.filter((tx) => {
            if (!tx.date) return false;
            if (startDate && tx.date < startDate) return false;
            if (endDate && tx.date > endDate) return false;
            return true;
        });
    }, [transactions, startDate, endDate]);

    // Quick preset helper
    const handleSetPreset = (preset) => {
        const today = new Date();
        const toDateStr = today.toISOString().split('T')[0];

        if (preset === 'this-month') {
            const year = today.getFullYear();
            const month = String(today.getMonth() + 1).padStart(2, '0');
            setStartDate(`${year}-${month}-01`);
            setEndDate(toDateStr);
        } else if (preset === 'last-30') {
            const thirtyDaysAgo = new Date();
            thirtyDaysAgo.setDate(today.getDate() - 30);
            setStartDate(thirtyDaysAgo.toISOString().split('T')[0]);
            setEndDate(toDateStr);
        } else if (preset === 'clear') {
            setStartDate('');
            setEndDate('');
        }
    };

    // Open modal to add a new transaction
    const handleOpenAdd = () => {
        setEditingId(null);
        setFormData({
            ...defaultTransactionState,
            id: crypto.randomUUID(),
            date: new Date().toISOString().split('T')[0],
        });
        setIsModalOpen(true);
    };

    // Open modal to edit an existing transaction
    const handleOpenEdit = (transaction) => {
        setEditingId(transaction.id);
        setFormData({ ...transaction });
        setIsModalOpen(true);
    };

    // Delete transaction
    const handleDelete = (id) => {
        setTransactions((prev) => prev.filter((item) => item.id !== id));
    };

    // Handle form input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: name === 'amount' ? (value === '' ? '' : Number(value)) : value,
        }));
    };

    // Save (Create or Update)
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.title.trim()) return;

        if (editingId) {
            setTransactions((prev) =>
                prev.map((item) => (item.id === editingId ? { ...formData } : item))
            );
        } else {
            setTransactions((prev) => [formData, ...prev]);
        }

        setIsModalOpen(false);
    };

    const hasFilterActive = Boolean(startDate || endDate);

    return (
        <div className="space-y-6">
            {/* ─── TOP ACTION BAR ─── */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-extrabold text-[#8a2512] font-serif tracking-tight">
                        Transactions
                    </h2>
                    <p className="text-sm text-gray-500 font-medium">
                        Manage your daily deposits and expenses
                    </p>
                </div>

                <button
                    type="button"
                    onClick={handleOpenAdd}
                    className="flex items-center gap-2 bg-[#8a2512] hover:bg-[#6e1e0e] text-white px-4 py-2.5 rounded-xl font-semibold shadow-sm transition-all cursor-pointer"
                >
                    <AddCircleOutlineIcon fontSize="small" />
                    <span>Add Transaction</span>
                </button>
            </div>

            {/* ─── DATE RANGE FILTER TOOLBAR ─── */}
            <div className="bg-white p-4 rounded-2xl border border-[#f1eae0] shadow-xs flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#8a2512]">
                        <CalendarTodayOutlinedIcon fontSize="small" />
                        <span>Date Range:</span>
                    </div>

                    {/* Start Date */}
                    <div className="flex items-center gap-2">
                        <input
                            type="date"
                            aria-label="Start Date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            className="px-3 py-1.5 border border-[#f1eae0] rounded-xl text-sm text-[#4e3a24] bg-[#fefbf6] focus:outline-none focus:border-[#8a2512] cursor-pointer"
                        />
                        <span className="text-gray-400">
              <ArrowForwardOutlinedIcon sx={{ fontSize: 16 }} />
            </span>
                        {/* End Date */}
                        <input
                            type="date"
                            aria-label="End Date"
                            min={startDate || undefined}
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            className="px-3 py-1.5 border border-[#f1eae0] rounded-xl text-sm text-[#4e3a24] bg-[#fefbf6] focus:outline-none focus:border-[#8a2512] cursor-pointer"
                        />
                    </div>

                    {/* Presets */}
                    <div className="flex items-center gap-1.5 ml-1">
                        <button
                            type="button"
                            onClick={() => handleSetPreset('this-month')}
                            className="text-xs px-2.5 py-1 rounded-lg border border-[#f1eae0] text-gray-600 hover:bg-[#fff9f2] hover:text-[#8a2512] transition cursor-pointer"
                        >
                            This Month
                        </button>
                        <button
                            type="button"
                            onClick={() => handleSetPreset('last-30')}
                            className="text-xs px-2.5 py-1 rounded-lg border border-[#f1eae0] text-gray-600 hover:bg-[#fff9f2] hover:text-[#8a2512] transition cursor-pointer"
                        >
                            Last 30 Days
                        </button>
                    </div>

                    {/* Reset / Clear */}
                    {hasFilterActive && (
                        <button
                            type="button"
                            onClick={() => handleSetPreset('clear')}
                            className="flex items-center gap-1 text-xs font-semibold text-gray-500 hover:text-red-600 bg-gray-50 hover:bg-red-50 border border-gray-200 px-3 py-1.5 rounded-xl transition cursor-pointer"
                        >
                            <FilterAltOffOutlinedIcon sx={{ fontSize: 16 }} />
                            <span>Reset</span>
                        </button>
                    )}
                </div>

                {/* Counter Info */}
                <div className="text-xs font-medium text-gray-500">
                    Showing <span className="font-bold text-[#8a2512]">{filteredTransactions.length}</span> of {transactions.length} records
                </div>
            </div>

            {/* ─── TRANSACTION LIST TABLE ─── */}
            <div className="bg-white rounded-2xl border border-[#f1eae0] shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                        <tr className="border-b border-[#f1eae0] bg-[#fefbf6] text-xs font-semibold text-gray-500 uppercase tracking-wider">
                            <th className="py-3.5 px-6 w-16 text-center">#</th>
                            <th className="py-3.5 px-6">Title</th>
                            <th className="py-3.5 px-6 w-32">Date</th>
                            <th className="py-3.5 px-6 w-32">Type</th>
                            <th className="py-3.5 px-6 text-right w-40">Amount</th>
                            <th className="py-3.5 px-6 text-center w-28">Actions</th>
                        </tr>
                        </thead>
                        <tbody className="divide-y divide-[#f5efe6] text-sm font-medium text-[#4e3a24]">
                        {filteredTransactions.length === 0 ? (
                            <tr>
                                <td colSpan="6" className="py-8 text-center text-gray-400">
                                    {hasFilterActive
                                        ? 'No transactions found within the selected date range.'
                                        : 'No transactions recorded yet. Click "Add Transaction" above.'}
                                </td>
                            </tr>
                        ) : (
                            filteredTransactions.map((tx, index) => {
                                const isDeposit = tx.type.toLowerCase() === 'deposit';

                                return (
                                    <tr
                                        key={tx.id}
                                        className="hover:bg-[#fff9f2] transition-colors duration-100"
                                    >
                                        {/* Serial Number */}
                                        <td className="py-4 px-6 text-center text-gray-400 font-semibold text-xs">
                                            {index + 1}
                                        </td>

                                        {/* Title & Category Sub-label */}
                                        <td className="py-4 px-6">
                                            <div className="font-bold text-[#3d2c1c]">{tx.title}</div>
                                            {tx.category && (
                                                <span className="text-[11px] text-gray-400 font-normal">
                            {tx.category}
                          </span>
                                            )}
                                        </td>

                                        {/* Transaction Date */}
                                        <td className="py-4 px-6 text-xs text-gray-500 font-medium whitespace-nowrap">
                                            {tx.date || '—'}
                                        </td>

                                        {/* Type Badge */}
                                        <td className="py-4 px-6">
                        <span
                            className={`inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full capitalize ${
                                isDeposit
                                    ? 'bg-[#f0f4ea] text-[#6b8e23]'
                                    : 'bg-red-50 text-red-600'
                            }`}
                        >
                          {tx.type}
                        </span>
                                        </td>

                                        {/* Amount */}
                                        <td
                                            className={`py-4 px-6 text-right font-bold text-base ${
                                                isDeposit ? 'text-[#6b8e23]' : 'text-red-500'
                                            }`}
                                        >
                                            {isDeposit ? '+' : '-'} {Number(tx.amount).toLocaleString()}{' '}
                                            <span className="text-xs text-gray-400 font-normal">
                          {tx.currency}
                        </span>
                                        </td>

                                        {/* Row Action Buttons */}
                                        <td className="py-4 px-6 text-center">
                                            <div className="flex items-center justify-center gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => handleOpenEdit(tx)}
                                                    title="Edit"
                                                    className="p-1.5 rounded-lg text-gray-500 hover:text-[#8a2512] hover:bg-[#ffe8ce] transition-all cursor-pointer"
                                                >
                                                    <EditOutlinedIcon fontSize="small" />
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => handleDelete(tx.id)}
                                                    title="Delete"
                                                    className="p-1.5 rounded-lg text-gray-500 hover:text-red-600 hover:bg-red-50 transition-all cursor-pointer"
                                                >
                                                    <DeleteOutlineIcon fontSize="small" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* ─── ADD / EDIT MODAL ─── */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs">
                    <div className="bg-white rounded-2xl border border-[#f1eae0] shadow-xl w-full max-w-md p-6 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
                        <h3 className="text-xl font-bold font-serif text-[#8a2512] mb-4">
                            {editingId ? 'Edit Transaction' : 'Add New Transaction'}
                        </h3>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Title */}
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-1">
                                    Title *
                                </label>
                                <input
                                    type="text"
                                    name="title"
                                    required
                                    value={formData.title}
                                    onChange={handleChange}
                                    placeholder="e.g. Weekly Grocery"
                                    className="w-full px-3.5 py-2 border border-[#f1eae0] rounded-xl focus:outline-none focus:border-[#8a2512] text-sm"
                                />
                            </div>

                            {/* Date Input */}
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-1">
                                    Date *
                                </label>
                                <input
                                    type="date"
                                    name="date"
                                    required
                                    value={formData.date}
                                    onChange={handleChange}
                                    className="w-full px-3.5 py-2 border border-[#f1eae0] rounded-xl focus:outline-none focus:border-[#8a2512] text-sm bg-white cursor-pointer"
                                />
                            </div>

                            {/* Type and Amount in a 2-column grid */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-1">
                                        Type
                                    </label>
                                    <select
                                        name="type"
                                        value={formData.type}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-[#f1eae0] rounded-xl focus:outline-none focus:border-[#8a2512] text-sm bg-white cursor-pointer"
                                    >
                                        <option value="expense">Expense</option>
                                        <option value="deposit">Deposit</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-1">
                                        Amount ({formData.currency}) *
                                    </label>
                                    <input
                                        type="number"
                                        name="amount"
                                        min="0"
                                        step="any"
                                        required
                                        value={formData.amount}
                                        onChange={handleChange}
                                        className="w-full px-3.5 py-2 border border-[#f1eae0] rounded-xl focus:outline-none focus:border-[#8a2512] text-sm"
                                    />
                                </div>
                            </div>

                            {/* Category */}
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-1">
                                    Category *
                                </label>
                                <select
                                    name="category"
                                    required
                                    value={formData.category}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-[#f1eae0] rounded-xl focus:outline-none focus:border-[#8a2512] text-sm bg-white cursor-pointer"
                                >
                                    <option value="" disabled>Select a category</option>
                                    {EXPENSE_CATEGORIES.map((cat) => (
                                        <option key={cat.id} value={cat.name}>
                                            {cat.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex justify-end gap-3 pt-4 border-t border-[#f5efe6] mt-6">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-4 py-2 rounded-xl text-sm font-semibold text-gray-500 hover:bg-gray-100 transition cursor-pointer"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 rounded-xl text-sm font-semibold bg-[#8a2512] hover:bg-[#6e1e0e] text-white shadow-sm transition cursor-pointer"
                                >
                                    {editingId ? 'Save Changes' : 'Add Record'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TransactionsPage;