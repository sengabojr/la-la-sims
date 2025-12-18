import React, { useState, useEffect, useRef } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { 
  LayoutDashboard, Package, ArrowDownCircle, ArrowUpCircle, 
  FileText, LogOut, Settings, User, Bell, Clock, Users, ChevronDown 
} from 'lucide-react';
import systemLogo from '../assets/images/logo.png';

const Layout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [lowStockCount, setLowStockCount] = useState(0);
  const [isTeamOpen, setIsTeamOpen] = useState(false);
  const dropdownRef = useRef(null);

  const menuItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/spareparts', icon: Package, label: 'Spare Parts' },
    { path: '/stockin', icon: ArrowDownCircle, label: 'Stock In' },
    { path: '/stockout', icon: ArrowUpCircle, label: 'Stock Out' },
    { path: '/reports', icon: FileText, label: 'Reports' },
  ];

  const teamMembers = ['Mugisha Benjamin', 'Iyabivuze Bushake Kevin', 'Nzayituriki Adeline'];

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setIsTeamOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      clearInterval(timer);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    axios.get('http://localhost:5000/api/dashboard/stats', { withCredentials: true })
      .then(res => setLowStockCount(res.data.lowStockCount))
      .catch(() => {});
  }, [location.pathname]);

  return (
    <div className="flex h-screen bg-gray-50 font-sans">
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col shadow-sm">
        <div className="p-6 border-b border-gray-100 flex items-center justify-center">
          <Link to="/dashboard"><img src={systemLogo} alt="Logo" className="h-12 w-auto object-contain" /></Link>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {menuItems.map((item) => (
            <Link key={item.path} to={item.path} className={`flex items-center px-4 py-3 rounded-xl font-bold transition-all ${location.pathname === item.path ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-500 hover:bg-indigo-50 hover:text-indigo-600'}`}>
              <item.icon className="mr-3" size={20} /> {item.label}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-gray-100">
          <button onClick={() => navigate('/')} className="flex items-center w-full px-4 py-3 text-red-500 hover:bg-red-50 rounded-xl font-bold transition"><LogOut className="mr-3" size={20} /> Logout</button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-8 z-50 shadow-sm">
          <div className="flex items-center bg-gray-50 px-4 py-2 rounded-2xl border border-gray-100 w-48">
            <Clock size={18} className="text-indigo-500 mr-2" />
            <div className="flex flex-col">
              <span className="text-sm font-black leading-none">{currentTime.toLocaleTimeString()}</span>
              <span className="text-[10px] font-bold text-gray-400 uppercase mt-1">{currentTime.toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}</span>
            </div>
          </div>

          <div className="relative" ref={dropdownRef}>
            <button onClick={() => setIsTeamOpen(!isTeamOpen)} className={`flex items-center px-5 py-2.5 rounded-2xl font-bold transition-all border ${isTeamOpen ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg' : 'bg-white text-gray-600 border-gray-200 hover:border-indigo-500 hover:text-indigo-600'}`}>
              <Users size={18} className="mr-2" /> Team <ChevronDown size={16} className={`ml-2 transition-transform ${isTeamOpen ? 'rotate-180' : ''}`} />
            </button>
            {isTeamOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-64 bg-white border border-gray-100 rounded-2xl shadow-2xl py-3 z-[60]">
                {teamMembers.map((m, i) => (
                  <div key={i} className="px-4 py-3 hover:bg-indigo-50 flex items-center transition-colors">
                    <div className="h-8 w-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-black mr-3">{m.charAt(0)}</div>
                    <span className="text-sm font-bold text-gray-700">{m}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center space-x-6">
            <div className="relative cursor-pointer" onClick={() => navigate('/spareparts')}>
              <div className="p-2.5 bg-gray-50 rounded-full border border-gray-100"><Bell size={22} className="text-gray-500" /></div>
              {lowStockCount > 0 && <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full animate-pulse">{lowStockCount}</span>}
            </div>
            <div className="flex items-center pl-6 border-l border-gray-100">
              <div className="text-right mr-3 hidden lg:block"><p className="text-sm font-black text-gray-800">Admin Manager</p><p className="text-[10px] font-bold text-green-500 uppercase">Online Now</p></div>
              <div className="h-11 w-11 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-indigo-100 ring-4 ring-indigo-50"><User size={20} /></div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-auto bg-gray-50/50">
          <Outlet />
          <footer className="p-8 mt-auto text-center border-t border-gray-100 bg-white/50 backdrop-blur-sm">
            <p className="text-gray-400 text-sm font-bold tracking-wide">SIMS Copyright 2025 | <span className="text-indigo-600">All Rights Reserved</span></p>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default Layout;