import React from "react";
import { Plus, LogOut } from "lucide-react";

const Header = ({ onAddExpense, onLogout }) => (
    <div className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
            <div>
                <h1 className="text-3xl font-bold text-gray-700">
                    Expense Tracker
                </h1>
                <p className="text-gray-500">Manage your finance easily</p>
            </div>

            <div className="flex gap-3">
                <button
                    onClick={onAddExpense}
                    className="px-4 py-2 bg-gray-600 text-white rounded-xl flex items-center gap-2 hover:bg-gray-700 transition"
                >
                    <Plus className="w-4 h-4" />
                    Add Expense
                </button>

                <button
                    onClick={onLogout}
                    className="px-4 py-2 bg-red-500 text-white rounded-xl flex items-center gap-2 hover:bg-red-600 transition"
                >
                    <LogOut className="w-4 h-4" />
                    Logout
                </button>
            </div>
        </div>
    </div>
);

export default Header;
