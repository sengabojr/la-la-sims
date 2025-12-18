import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { FileText, Download, Calendar, Loader2, AlertCircle } from 'lucide-react';

// 1. IMPORT YOUR LOGO NORMALLY
import systemLogo from '../assets/images/Logo.png'; 

const ReportsPage = () => {
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchReports = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/reports/activity', { withCredentials: true });
                setActivities(res.data);
                setLoading(false);
            // eslint-disable-next-line no-unused-vars
            } catch (err) {
                setError("Could not fetch activity data.");
                setLoading(false);
            }
        };
        fetchReports();
    }, []);

    const exportPDF = () => {
        try {
            const doc = new jsPDF();
            doc.addImage(systemLogo, 'PNG', 14, 10, 25, 25);

            // 3. HEADER TEXT (Positioned next to logo)
            doc.setFontSize(20);
            doc.setTextColor(40, 40, 40);
            doc.text("INVENTORY ACTIVITY REPORT", 45, 20);
            
            doc.setFontSize(10);
            doc.setTextColor(100);
            doc.text(`Official Transaction Report | Date: ${new Date().toLocaleDateString()}`, 45, 26);
            doc.text("Location: Kigali, Rwanda", 45, 31);

            // 4. PREPARE DATA & CALCULATE TOTALS
            const tableColumn = ["Date", "Spare Part", "Type", "Quantity"];
            let totalIn = 0;
            let totalOut = 0;

            const tableRows = activities.map(act => {
                if(act.type === 'IN') totalIn += Number(act.qty);
                else totalOut += Number(act.qty);

                return [
                    new Date(act.date).toLocaleDateString(),
                    act.name,
                    act.type === 'IN' ? 'STOCK IN' : 'STOCK OUT',
                    act.qty
                ];
            });

            // 5. GENERATE TABLE
            autoTable(doc, {
                head: [tableColumn],
                body: tableRows,
                startY: 40,
                theme: 'striped',
                headStyles: { fillColor: [79, 70, 229] },
                // Add a summary row at the very bottom of the table
                didDrawPage: (data) => {
                    let finalY = data.cursor.y;
                    doc.setFontSize(10);
                    doc.setTextColor(0);
                    doc.setFont(undefined, 'bold');
                    doc.text(`Summary: Total In: ${totalIn} | Total Out: ${totalOut}`, 14, finalY + 10);
                }
            });

            doc.save(`Inventory_Report_${new Date().toLocaleDateString()}.pdf`);
        } catch (err) {
            console.error("PDF Error:", err);
            alert("Ensure the logo file exists in src/assets/logo.png");
        }
    };

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800 flex items-center">
                        <FileText className="mr-2 text-indigo-600" /> Professional Reports
                    </h1>
                    <p className="text-gray-500">Inventory movement history with PDF export</p>
                </div>
                <button 
                    onClick={exportPDF}
                    disabled={activities.length === 0}
                    className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center hover:bg-indigo-700 transition shadow-lg shadow-indigo-100 disabled:bg-gray-300"
                >
                    <Download size={18} className="mr-2" /> Download Report
                </button>
            </div>

            {error && <div className="p-4 bg-red-50 text-red-600 rounded-xl mb-4">{error}</div>}

            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50 text-xs font-bold text-gray-500 uppercase">
                        <tr>
                            <th className="px-6 py-4 text-left">Date</th>
                            <th className="px-6 py-4 text-left">Item Name</th>
                            <th className="px-6 py-4 text-center">Type</th>
                            <th className="px-6 py-4 text-center">Qty</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {loading ? (
                            <tr><td colSpan="4" className="py-20 text-center"><Loader2 className="animate-spin inline text-indigo-600" /></td></tr>
                        ) : activities.map((act, i) => (
                            <tr key={i} className="hover:bg-gray-50 transition">
                                <td className="px-6 py-4 text-gray-500">{new Date(act.date).toLocaleDateString()}</td>
                                <td className="px-6 py-4 font-bold text-gray-900">{act.name}</td>
                                <td className="px-6 py-4 text-center">
                                    <span className={`px-3 py-1 rounded-full text-[10px] font-black ${act.type === 'IN' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                        {act.type}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-center font-bold">{act.qty}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ReportsPage;