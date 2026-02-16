import React from "react";
import { X, DollarSign } from "lucide-react";

function Model({ onClose, onSubmit }) {
    const [form, setForm] = React.useState({
        description: "",
        amount: "",
        category: "",
        date: "",
        notes: ""
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        onSubmit({ ...form, amount: Number(form.amount) });
    };

    return (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl w-full max-w-lg p-6 shadow-2xl">
                <div className="flex justify-between mb-4">
                    <h2 className="text-xl font-bold">Add Expense</h2>
                    <button onClick={onClose} aria-label="Close modal">
                        <X />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        type="text"
                        placeholder="Description"
                        className="w-full border-2 rounded-xl px-4 py-3"
                        value={form.description}
                        onChange={(e) => setForm({ ...form, description: e.target.value })}
                        required
                    />

                    <div className="grid grid-cols-2 gap-4">
                        <div className="relative">
                            <DollarSign className="absolute left-3 top-3 text-gray-400" />
                            <input
                                type="number"
                                placeholder="Amount"
                                className="w-full pl-8 border-2 rounded-xl px-4 py-3"
                                value={form.amount}
                                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                                required
                            />
                        </div>

                        <input
                            type="date"
                            className="border-2 rounded-xl px-4 py-3"
                            value={form.date}
                            onChange={(e) => setForm({ ...form, date: e.target.value })}
                            required
                        />
                    </div>

                    <select
                        className="w-full border-2 rounded-xl px-4 py-3"
                        value={form.category}
                        onChange={(e) => setForm({ ...form, category: e.target.value })}
                        required
                    >
                        <option value="">Select Category</option>
                        <option>Food</option>
                        <option>Transportation</option>
                        <option>Electronics</option>
                        <option>Entertainment</option>
                        <option>Shopping</option>
                        <option>Bills</option>
                        <option>HealthCare</option>
                        <option>Other</option>
                    </select>

                    <textarea
                        placeholder="Notes"
                        className="w-full border-2 rounded-xl px-4 py-3"
                        value={form.notes}
                        onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    />

                    <div className="flex gap-3">
                        <button
                            type="submit"
                            className="flex-1 bg-gray-700 text-white py-3 rounded-xl"
                        >
                            Add Expense
                        </button>
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 border rounded-xl"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Model;