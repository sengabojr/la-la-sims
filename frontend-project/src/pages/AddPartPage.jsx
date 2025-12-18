import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Save, ArrowLeft } from 'lucide-react';

const AddPartPage = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        category: '',
        quantity: '',
        unit_price: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/parts', formData, { withCredentials: true });
            navigate('/spareparts');
        } catch (err) {
            alert("Database Error: " + (err.response?.data?.error || "Check your backend terminal"));
        }
    };

    return (
        <div className="max-w-xl mx-auto p-6 mt-10 bg-white rounded-3xl border shadow-sm">
            <button onClick={() => navigate('/spareparts')} className="flex items-center text-gray-400 mb-6 hover:text-indigo-600 font-semibold">
                <ArrowLeft className="mr-2" size={18} /> Back to List
            </button>
            <h2 className="text-2xl font-bold text-gray-800 mb-8">Add New Spare Part</h2>
            
            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Item Name</label>
                    <input required type="text" className="w-full p-4 bg-gray-50 border rounded-2xl outline-indigo-500" 
                        onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Category</label>
                    <input required type="text" className="w-full p-4 bg-gray-50 border rounded-2xl outline-indigo-500" 
                        onChange={e => setFormData({...formData, category: e.target.value})} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Quantity</label>
                        <input required type="number" className="w-full p-4 bg-gray-50 border rounded-2xl outline-indigo-500" 
                            onChange={e => setFormData({...formData, quantity: e.target.value})} />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Unit Price (RWF)</label>
                        <input required type="number" className="w-full p-4 bg-gray-50 border rounded-2xl outline-indigo-500" 
                            onChange={e => setFormData({...formData, unit_price: e.target.value})} />
                    </div>
                </div>
                <button type="submit" className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold hover:bg-indigo-700 transition flex items-center justify-center">
                    <Save className="mr-2" size={20} /> Save Part
                </button>
            </form>
        </div>
    );
};

export default AddPartPage;