import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import { Edit3, Save, X, Loader2 } from 'lucide-react';

const EditPartPage = () => {
  const { id } = useParams(); // This gets the ID from the browser URL
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  
  // Ensure these keys match your Backend model exactly
  const [formData, setFormData] = useState({
    name: '',
    unit_price: '',
    quantity: ''
  });

  // 1. Fetch current data so the form isn't empty
  useEffect(() => {
    const getPartData = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/parts/${id}`, { withCredentials: true });
        setFormData({
          name: res.data.name,
          unit_price: res.data.unit_price,
          quantity: res.data.quantity
        });
      } catch (err) {
        console.error("Fetch Error:", err);
        alert("Could not load part data.");
      } finally {
        setFetching(false);
      }
    };
    getPartData();
  }, [id]);

  // 2. The Update Function
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // URL must be exactly your update endpoint
      const response = await axios.put(
        `http://localhost:5000/api/parts/${id}`, 
        formData, 
        { withCredentials: true }
      );

      if (response.status === 200 || response.status === 204) {
        navigate('/spareparts'); // Go back on success
      }
    } catch (err) {
      console.error("Update Error:", err.response?.data || err.message);
      alert(`Update Failed: ${err.response?.data?.message || "Check console"}`);
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <div className="p-20 text-center"><Loader2 className="animate-spin inline mr-2" /> Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto p-8 mt-4">
      <div className="bg-white rounded-[2.5rem] shadow-xl border border-gray-100 overflow-hidden">
        <div className="p-8 bg-indigo-600 text-white flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-black italic">Edit Part Registry</h2>
            <p className="opacity-80 text-sm">Update records for {formData.name}</p>
          </div>
          <Edit3 size={40} className="opacity-20" />
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-xs font-black uppercase text-gray-400 mb-2">Part Name</label>
              <input 
                required
                type="text" 
                className="w-full p-4 bg-gray-50 border rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 font-bold"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-xs font-black uppercase text-gray-400 mb-2">Unit Price (RWF)</label>
              <input 
                required
                type="number" 
                className="w-full p-4 bg-gray-50 border rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 font-bold"
                value={formData.unit_price}
                onChange={e => setFormData({...formData, unit_price: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-xs font-black uppercase text-gray-400 mb-2">Current Stock</label>
              <input 
                required
                type="number" 
                className="w-full p-4 bg-gray-50 border rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 font-bold"
                value={formData.quantity}
                onChange={e => setFormData({...formData, quantity: e.target.value})}
              />
            </div>
          </div>

          <div className="flex space-x-4 pt-4">
            <button type="button" onClick={() => navigate(-1)} className="flex-1 py-4 font-black text-gray-400">Cancel</button>
            <button type="submit" disabled={loading} className="flex-[2] py-4 bg-indigo-600 text-white rounded-2xl font-black flex items-center justify-center shadow-lg">
              {loading ? <Loader2 className="animate-spin" /> : <><Save size={18} className="mr-2"/> Update Records</>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditPartPage;