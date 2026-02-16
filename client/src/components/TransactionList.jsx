import React from "react";
import { Trash2 } from "lucide-react";
import { deleteExpense } from "../api";

const TransactionList = ({ expenses }) => {

    const handleDelete = async (id) => {
        await deleteExpense(id);
        window.location.reload();
    };

    if (!expenses.length)
        return <p className="text-center mt-10">No transactions</p>;

    return (
        <div className="space-y-3">
            {expenses.map((e) => (
                <div
                    key={e._id}
                    className="p-4 bg-white rounded-xl shadow flex justify-between items-center"
                >
                    <div>
                        <h4 className="font-bold">{e.description}</h4>
                        <p className="text-sm text-gray-500">
                            {e.category} • {e.date?.split("T")[0]}
                        </p>
                    </div>

                    <div className="flex gap-3 items-center">
                        <span className="font-bold">${e.amount}</span>
                        <button
                            onClick={() => handleDelete(e._id)}
                            className="text-red-500"
                        >
                            <Trash2 size={18} />
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default TransactionList;
