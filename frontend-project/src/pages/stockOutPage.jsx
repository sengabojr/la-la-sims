import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { ArrowUpCircle, Save, X, Loader2 } from 'lucide-react';

const StockOutPage = () => {
  const navigate = useNavigate();
  const [parts, setParts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    part_id: '',
    stock_out_quantity: '',
    stock_out_date: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    axios.get('http://localhost:5000/api/parts', { withCredentials: true })
      .then(res => setParts(res.data)).catch(err => console.error(err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('http://localhost:5000/api/stockout', formData, { withCredentials: true });
      navigate('/spareparts');
    } catch (err) { alert(err.response?.data?.message || "Stock out failed"); } finally { setLoading(false); }
  };

  return (
    <div className="max-w-4xl mx-auto p-8 mt-4">
      <div className="bg-white rounded-[2.5rem] shadow-xl shadow-red-100/50 border border-gray-100 overflow-hidden">
        <div className="p-8 bg-red-400 text-white flex justify-between items-center">
          <div><h2 className="text-2xl font-black italic">Stock Out Entry</h2><p className="opacity-80 text-sm">Record items leaving the warehouse registry</p></div>
          <ArrowUpCircle size={40} className="opacity-20" />
        </div>
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-2">
              <label className="block text-xs font-black uppercase text-gray-400 mb-2 ml-1">Select Spare Part</label>
              <select required className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-red-500 outline-none font-bold" value={formData.part_id} onChange={e => setFormData({...formData, part_id: e.target.value})}>
                <option value=""> Search and Select Part </option>
                {parts.map(p => <option key={p.part_id} value={p.part_id}>{p.name} (Available: {p.quantity})</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-black uppercase text-gray-400 mb-2 ml-1">Outgoing Quantity</label>
              <input required type="number" className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-red-500 outline-none font-bold" value={formData.stock_out_quantity} onChange={e => setFormData({...formData, stock_out_quantity: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs font-black uppercase text-gray-400 mb-2 ml-1">Movement Date</label>
              <input required type="date" className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-red-500 outline-none font-bold text-gray-500" value={formData.stock_out_date} onChange={e => setFormData({...formData, stock_out_date: e.target.value})} />
            </div>
          </div>
          <div className="flex space-x-4 pt-4">
            <button type="button" onClick={() => navigate(-1)} className="flex-1 py-4 rounded-2xl font-black text-gray-400 hover:bg-gray-50 transition flex items-center justify-center"><X size={18} className="mr-2"/> Cancel</button>
            <button type="submit" disabled={loading} className="flex-[2] py-4 bg-red-400 text-white rounded-2xl font-black shadow-lg shadow-red-100 hover:bg-red-700 transition flex items-center justify-center">
              {loading ? <Loader2 className="animate-spin" /> : <><Save size={18} className="mr-2"/> Confirm Issuance</>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StockOutPage;