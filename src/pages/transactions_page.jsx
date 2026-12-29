import { useState, useMemo } from "react";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import AddOutlinedIcon from "@mui/icons-material/AddOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import FilterAltOffOutlinedIcon from "@mui/icons-material/FilterAltOffOutlined";
import ArrowForwardOutlinedIcon from "@mui/icons-material/ArrowForwardOutlined";
import { EXPENSE_CATEGORIES } from "../data/categories.jsx";
import PageHeader from "../components/ui/page_header.jsx";
import Card from "../components/ui/card.jsx";
import Badge from "../components/ui/badge.jsx";
import Button from "../components/ui/button.jsx";
import Modal from "../components/ui/modal.jsx";
import { TextInput, SelectInput } from "../components/ui/input.jsx";

// Default schema format
const defaultTransactionState = {
    id: "",
    title: "",
    date: new Date().toISOString().split("T")[0], // Defaults to today (YYYY-MM-DD)
    type: "expense", // 'deposit' or 'expense'
    amount: 0,
    currency: "BDT",
    account: "Cash",
    category: "Food",
    payee: "",
    description: "",
};

const TransactionsPage = () => {
    // Sample initial transactions across different dates
    const [transactions, setTransactions] = useState([
        {
            ...defaultTransactionState,
            id: "tx-1",
            title: "Monthly Salary",
            date: "2026-12-01",
            type: "deposit",
            amount: 45000,
            category: "Others",
        },
        {
            ...defaultTransactionState,
            id: "tx-2",
            title: "Grocery Mart",
            date: "2026-12-03",
            type: "expense",
            amount: 3200,
            category: "Food",
        },
        {
            ...defaultTransactionState,
            id: "tx-3",
            title: "Electricity Bill",
            date: "2026-12-05",
            type: "expense",
            amount: 1450,
            category: "Utility bills",
        },
        {
            ...defaultTransactionState,
            id: "tx-4",
            title: "Internet & WiFi",
            date: "2026-11-28",
            type: "expense",
            amount: 1200,
            category: "Utility bills",
        },
    ]);

    // Date Range filter states (YYYY-MM-DD)
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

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
        const toDateStr = today.toISOString().split("T")[0];

        if (preset === "this-month") {
            const year = today.getFullYear();
            const month = String(today.getMonth() + 1).padStart(2, "0");
            setStartDate(`${year}-${month}-01`);
            setEndDate(toDateStr);
        } else if (preset === "last-30") {
            const thirtyDaysAgo = new Date();
            thirtyDaysAgo.setDate(today.getDate() - 30);
            setStartDate(thirtyDaysAgo.toISOString().split("T")[0]);
            setEndDate(toDateStr);
        } else if (preset === "clear") {
            setStartDate("");
            setEndDate("");
        }
    };

    // Open modal to add a new transaction
    const handleOpenAdd = () => {
        setEditingId(null);
        setFormData({
            ...defaultTransactionState,
            id: crypto.randomUUID(),
            date: new Date().toISOString().split("T")[0],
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
            [name]: name === "amount" ? (value === "" ? "" : Number(value)) : value,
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
            <PageHeader
                title="Transactions"
                subtitle="Manage your daily deposits and expenses"
                action={
                    <Button onClick={handleOpenAdd}>
                        <AddOutlinedIcon fontSize="small" />
                        <span>Add Transaction</span>
                    </Button>
                }
            />

            {/* Date Range Filter Toolbar */}
            <Card padding="sm" className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                        <CalendarTodayOutlinedIcon sx={{ fontSize: 15 }} />
                        <span>Date Range</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <input
                            type="date"
                            aria-label="Start Date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            className="rounded-[var(--radius-control)] border border-line bg-canvas px-3 py-1.5 text-sm text-ink transition-colors focus:border-copper focus:outline-none focus:ring-2 focus:ring-copper/15 cursor-pointer"
                        />
                        <span className="text-ink-muted">
                            <ArrowForwardOutlinedIcon sx={{ fontSize: 15 }} />
                        </span>
                        <input
                            type="date"
                            aria-label="End Date"
                            min={startDate || undefined}
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            className="rounded-[var(--radius-control)] border border-line bg-canvas px-3 py-1.5 text-sm text-ink transition-colors focus:border-copper focus:outline-none focus:ring-2 focus:ring-copper/15 cursor-pointer"
                        />
                    </div>

                    <div className="flex items-center gap-1.5">
                        <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => handleSetPreset("this-month")}
                        >
                            This Month
                        </Button>
                        <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => handleSetPreset("last-30")}
                        >
                            Last 30 Days
                        </Button>
                    </div>

                    {hasFilterActive && (
                        <Button
                            variant="danger"
                            size="sm"
                            onClick={() => handleSetPreset("clear")}
                        >
                            <FilterAltOffOutlinedIcon sx={{ fontSize: 15 }} />
                            <span>Reset</span>
                        </Button>
                    )}
                </div>

                <div className="text-xs font-medium text-ink-muted tabular-nums">
                    Showing{" "}
                    <span className="font-semibold text-ink">
                        {filteredTransactions.length}
                    </span>{" "}
                    of {transactions.length} records
                </div>
            </Card>

            {/* Transactions Table */}
            <Card padding="none" className="overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left">
                        <thead>
                            <tr className="border-b border-line bg-surface-muted/70 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-muted">
                                <th className="w-14 px-5 py-3.5 text-center">#</th>
                                <th className="px-5 py-3.5">Title</th>
                                <th className="w-32 px-5 py-3.5">Date</th>
                                <th className="w-28 px-5 py-3.5">Type</th>
                                <th className="w-40 px-5 py-3.5 text-right">Amount</th>
                                <th className="w-28 px-5 py-3.5 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-line text-sm text-ink">
                            {filteredTransactions.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan="6"
                                        className="px-6 py-12 text-center text-sm text-ink-muted"
                                    >
                                        {hasFilterActive
                                            ? "No transactions found within the selected date range."
                                            : 'No transactions recorded yet. Click "Add Transaction" above.'}
                                    </td>
                                </tr>
                            ) : (
                                filteredTransactions.map((tx, index) => {
                                    const isDeposit = tx.type.toLowerCase() === "deposit";

                                    return (
                                        <tr
                                            key={tx.id}
                                            className="transition-colors duration-100 hover:bg-canvas/70"
                                        >
                                            <td className="px-5 py-4 text-center text-xs font-medium text-ink-muted tabular-nums">
                                                {index + 1}
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="font-semibold text-ink">
                                                    {tx.title}
                                                </div>
                                                {tx.category && (
                                                    <span className="text-xs text-ink-muted">
                                                        {tx.category}
                                                    </span>
                                                )}
                                            </td>

                                            <td className="whitespace-nowrap px-5 py-4 text-xs font-medium text-ink-secondary tabular-nums">
                                                {tx.date || "—"}
                                            </td>

                                            <td className="px-5 py-4">
                                                <Badge
                                                    variant={isDeposit ? "income" : "expense"}
                                                    className="capitalize"
                                                >
                                                    {tx.type}
                                                </Badge>
                                            </td>

                                            <td
                                                className={`px-5 py-4 text-right font-semibold tabular-nums ${
                                                    isDeposit
                                                        ? "text-sage"
                                                        : "text-terracotta"
                                                }`}
                                            >
                                                {isDeposit ? "+" : "-"}{" "}
                                                {Number(tx.amount).toLocaleString()}{" "}
                                                <span className="text-[11px] font-medium text-ink-muted">
                                                    {tx.currency}
                                                </span>
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex items-center justify-center gap-1">
                                                    <button
                                                        type="button"
                                                        onClick={() => handleOpenEdit(tx)}
                                                        title="Edit"
                                                        aria-label={`Edit ${tx.title}`}
                                                        className="rounded-lg p-1.5 text-ink-muted transition-colors hover:bg-copper-soft hover:text-copper cursor-pointer"
                                                    >
                                                        <EditOutlinedIcon fontSize="small" />
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleDelete(tx.id)}
                                                        title="Delete"
                                                        aria-label={`Delete ${tx.title}`}
                                                        className="rounded-lg p-1.5 text-ink-muted transition-colors hover:bg-terracotta-soft hover:text-terracotta cursor-pointer"
                                                    >
                                                        <DeleteOutlinedIcon fontSize="small" />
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
            </Card>

            {/* Add / Edit Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={editingId ? "Edit Transaction" : "Add Transaction"}
                subtitle="Record a deposit or expense entry"
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <TextInput
                        label="Title *"
                        type="text"
                        name="title"
                        id="tx-title"
                        required
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="e.g. Weekly Grocery"
                    />

                    <TextInput
                        label="Date *"
                        type="date"
                        name="date"
                        id="tx-date"
                        required
                        value={formData.date}
                        onChange={handleChange}
                        className="cursor-pointer"
                    />

                    <div className="grid grid-cols-2 gap-4">
                        <SelectInput
                            label="Type"
                            name="type"
                            id="tx-type"
                            value={formData.type}
                            onChange={handleChange}
                        >
                            <option value="expense">Expense</option>
                            <option value="deposit">Deposit</option>
                        </SelectInput>

                        <TextInput
                            label={`Amount (${formData.currency}) *`}
                            type="number"
                            name="amount"
                            id="tx-amount"
                            min="0"
                            step="any"
                            required
                            value={formData.amount}
                            onChange={handleChange}
                            className="tabular-nums"
                        />
                    </div>

                    <SelectInput
                        label="Category *"
                        name="category"
                        id="tx-category"
                        required
                        value={formData.category}
                        onChange={handleChange}
                    >
                        <option value="" disabled>
                            Select a category
                        </option>
                        {EXPENSE_CATEGORIES.map((cat) => (
                            <option key={cat.id} value={cat.name}>
                                {cat.name}
                            </option>
                        ))}
                    </SelectInput>

                    <div className="mt-6 flex justify-end gap-2.5 border-t border-line pt-4">
                        <Button
                            variant="secondary"
                            onClick={() => setIsModalOpen(false)}
                        >
                            Cancel
                        </Button>
                        <Button type="submit">
                            {editingId ? "Save Changes" : "Add Record"}
                        </Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default TransactionsPage;
