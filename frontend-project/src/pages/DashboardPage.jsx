import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Package, DollarSign, AlertTriangle, Loader2 } from 'lucide-react';

const DashboardPage = () => {
    const [stats, setStats] = useState({
        totalParts: 0,
        inventoryValue: 0,
        lowStockCount: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/dashboard/stats', { withCredentials: true });
                setStats(res.data);
            // eslint-disable-next-line no-unused-vars
            } catch (err) {
                console.error("Failed to fetch dashboard stats");
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    const cards = [
        {
            title: "Total Spare Parts",
            value: stats.totalParts,
            icon: <Package className="text-blue-600" size={24} />,
            bg: "bg-blue-50",
            footer: "Total items in registry"
        },
        {
            title: "Inventory Value",
            value: `${Number(stats.inventoryValue).toLocaleString()} RWF`,
            icon: <DollarSign className="text-green-600" size={24} />,
            bg: "bg-green-50",
            footer: "Total monetary valuation"
        },
        {
            title: "Low Stock Alerts",
            value: stats.lowStockCount,
            icon: <AlertTriangle className="text-red-600" size={24} />,
            bg: "bg-red-50",
            footer: "Items below 10 units",
            color: "text-red-600"
        }
    ];

    if (loading) return (
        <div className="flex h-64 items-center justify-center">
            <Loader2 className="animate-spin text-indigo-600" size={40} />
        </div>
    );

    return (
        <div className="p-6">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">System Dashboard</h1>
                <p className="text-gray-500">Real-time inventory overview</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {cards.map((card, index) => (
                    <div key={index} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 rounded-2xl ${card.bg}`}>
                                {card.icon}
                            </div>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-500 mb-1">{card.title}</p>
                            <h3 className={`text-2xl font-bold ${card.color || 'text-gray-800'}`}>
                                {card.value}
                            </h3>
                            <p className="text-xs text-gray-400 mt-2 font-medium uppercase tracking-wider">
                                {card.footer}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-10 p-8 bg-indigo-900 rounded-3xl text-white flex justify-between items-center shadow-xl shadow-indigo-200">
                <div>
                    <h2 className="text-2xl font-bold mb-2">Inventory Health</h2>
                    <p className="opacity-80">You have {stats.lowStockCount} items that need restocking immediately.</p>
                </div>
                <button 
                    onClick={() => window.location.href='/spareparts'}
                    className="bg-white text-indigo-900 px-6 py-3 rounded-xl font-bold hover:bg-gray-100 transition"
                >
                    Manage Stock
                </button>
            </div>
        </div>
    );
};

export default DashboardPage;