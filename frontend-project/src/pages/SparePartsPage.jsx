import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Edit, Trash2, Plus, Search, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SparePartsPage = () => {
  const [parts, setParts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  // Fetch Parts
  const fetchParts = () => {
    axios.get('http://localhost:5000/api/parts', { withCredentials: true })
      .then(res => setParts(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchParts();
  }, []);

  // DELETE FUNCTION
  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete "${name}"? This will remove all history associated with this part.`)) {
      try {
        await axios.delete(`http://localhost:5000/api/parts/${id}`, { withCredentials: true });
        // Update the UI by filtering out the deleted part
        setParts(parts.filter(part => part.part_id !== id));
      } catch (err) {
        alert("Error deleting part. It might be linked to stock records.");
        console.error(err);
      }
    }
  };

  const filteredParts = parts.filter(part => 
    part.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8">
      {/* Header Section */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-black text-gray-800 tracking-tight">Inventory Registry</h1>
          <p className="text-gray-500 font-medium">Manage and monitor all spare parts</p>
        </div>
        <button 
          onClick={() => navigate('/spareparts/add')}
          className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center hover:bg-indigo-700 transition shadow-lg shadow-indigo-100"
        >
          <Plus size={20} className="mr-2" /> Add New Part
        </button>
      </div>

      {/* Table Card */}
      <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex items-center bg-gray-50/50">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by part name..." 
              className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 transition font-medium"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-xs font-black text-gray-400 uppercase tracking-widest bg-white">
              <th className="px-8 py-5">Part Name</th>
              <th className="px-8 py-5">Unit Price</th>
              <th className="px-8 py-5 text-center">Quantity</th>
              <th className="px-8 py-5">Total Valuation</th>
              <th className="px-8 py-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredParts.map((part) => (
              <tr key={part.part_id} className="hover:bg-indigo-50/30 transition-colors group">
                <td className="px-8 py-5 font-bold text-gray-800">{part.name}</td>
                <td className="px-8 py-5 text-gray-600 font-medium">
                  {Number(part.unit_price).toLocaleString()} RWF
                </td>
                <td className="px-8 py-5 text-center">
                  <span className={`px-4 py-1.5 rounded-xl font-black text-xs ${
                    part.quantity < 10 ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                  }`}>
                    {part.quantity} Units
                  </span>
                </td>
                <td className="px-8 py-5 font-black text-indigo-600">
                  {Number(part.total_price).toLocaleString()} RWF
                </td>
                <td className="px-8 py-5 text-right">
                  <div className="flex justify-end space-x-2">
                    {/* EDIT BUTTON */}
                    <button 
                      onClick={() => navigate(`/spareparts/edit/${part.part_id}`)}
                      className="p-2.5 text-gray-400 hover:text-indigo-600 hover:bg-white rounded-xl transition shadow-sm border border-transparent hover:border-gray-100"
                    >
                      <Edit size={18} />
                    </button>
                    {/* DELETE BUTTON */}
                    <button 
                      onClick={() => handleDelete(part.part_id, part.name)}
                      className="p-2.5 text-gray-400 hover:text-red-600 hover:bg-white rounded-xl transition shadow-sm border border-transparent hover:border-gray-100"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SparePartsPage;