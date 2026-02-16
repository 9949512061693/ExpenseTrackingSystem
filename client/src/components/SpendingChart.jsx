import React from 'react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from 'recharts';

const SpendingChart = ({ expenses = [] }) => (
    <div className="bg-white rounded-2xl p-6 shadow-lg border-gray-100">
        <div className="flex items-center justify-between mb-6">
            <div>
                <h3 className="text-xl font-bold text-gray-900">Weekly Spending</h3>
                <p className="text-sm text-gray-500 mt-1">Last 7 days trend</p>
            </div>
        </div>

        <ResponsiveContainer width="100%" height={260}>
            <LineChart data={expenses}>
                <defs>
                    <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#6366F1" />
                        <stop offset="100%" stopColor="#8B5CF6" />
                    </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />

                <XAxis
                    dataKey="date"
                    stroke="#9CA3AF"
                    fontSize={12}
                    tickLine={false}
                />

                <YAxis
                    stroke="#9CA3AF"
                    fontSize={12}
                    tickLine={false}
                />

                <Tooltip
                    formatter={(value) => `$${Number(value).toFixed(2)}`}
                    labelFormatter={(label) => {
                        try {
                            return `Date: ${new Date(label).toLocaleDateString()}`;
                        } catch {
                            return `Date: ${label}`;
                        }
                    }}
                />

                <Line
                    type="monotone"
                    dataKey="amount"
                    stroke="url(#lineGradient)"
                    strokeWidth={4}
                    dot={{
                        r: 5,
                        fill: "#6366F1",
                        stroke: "#fff",
                        strokeWidth: 3,
                    }}
                    activeDot={{ r: 7 }}
                />
            </LineChart>
        </ResponsiveContainer>
    </div>
);

export default SpendingChart;