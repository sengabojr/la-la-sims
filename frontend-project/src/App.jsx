import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Pages
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import SparePartsPage from './pages/SparePartsPage';
import AddPartPage from './pages/AddPartPage';
import EditPartPage from './pages/EditPartPage';
import StockInPage from './pages/StockInPage';
import StockOutPage from './pages/stockOutPage';
import ReportsPage from './pages/ReportsPage';

// Components
import Layout from './components/Layout';
import ProtectRoute from './components/ProtectRoute';

/**
 * App Component
 * * Handles the main routing for the Spare Parts Management System.
 * Protected routes are wrapped in a ProtectRoute and Layout component
 * to ensure only logged-in users see the navigation and sidebar.
 */
function App() {
    return (
        <Router>
            <Routes>
                {/* 1. Public Entry Point */}
                <Route path="/" element={<LoginPage />} /> 

                {/* 2. Protected Internal Routes */}
                <Route element={<ProtectRoute />}>
                    <Route element={<Layout />}>
                        {/* Dynamic Dashboard */}
                        <Route path="/dashboard" element={<DashboardPage />} /> 

                        {/* Spare Parts Management (Full CRUD) */}
                        <Route path="/spareparts" element={<SparePartsPage />} /> 
                        <Route path="/spareparts/add" element={<AddPartPage />} /> 
                        <Route path="/spareparts/edit/:id" element={<EditPartPage />} /> 

                        {/* Automated Stock Movements */}
                        <Route path="/stockin" element={<StockInPage />} /> 

                        <Route path="/stockout" element={<StockOutPage />} />
                        <Route path="/reports" element={<ReportsPage />} />
                    </Route>
                </Route>

                {/* 3. Global 404 Catch-all */}
                <Route path="*" element={
                    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
                        <div className="bg-white p-10 rounded-3xl shadow-xl text-center">
                            <h1 className="text-6xl font-black text-indigo-600 mb-4">404</h1>
                            <p className="text-xl text-gray-600 mb-8 font-medium">Oops! The page you are looking for doesn't exist.</p>
                            <button 
                                onClick={() => window.location.href = '/dashboard'}
                                className="px-8 py-3 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition"
                            >
                                Back to Dashboard
                            </button>
                        </div>
                    </div>
                } />
            </Routes>
        </Router>
    );
}

export default App;