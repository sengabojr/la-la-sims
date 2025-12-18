import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { User, Lock, BarChart2 } from 'lucide-react'; // Using lucide-react for icons

// IMPORTANT: Set your backend API base URL
const API_URL = 'http://localhost:5000/api/auth'; 

const LoginPage = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(''); 

        try {
            await axios.post(`${API_URL}/login`, { username, password }, {
                withCredentials: true 
            });

            // Redirect to the dashboard/homepage
            navigate('/dashboard'); 

        } catch (err) {
            const errorMessage = err.response?.data?.message || 'Login failed. Check server connection.';
            setError(errorMessage);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen p-4" 
             style={{ 
                 background: 'linear-gradient(135deg, #A78BFA 0%, #6366F1 100%)' // Soft purple/indigo background
             }}>
            
            <div className="w-full max-w-4xl flex bg-white rounded-3xl shadow-2xl overflow-hidden">
                
                {/* Left Panel (Visual/SIMS Info) - Matches the blue gradient side */}
                <div className="hidden md:flex md:w-1/2 p-12 items-center justify-center text-white" 
                     style={{ 
                         background: 'linear-gradient(135deg, #4F46E5 0%, #3B82F6 100%)' // Deeper blue gradient
                     }}>
                    <div className="text-center">
                        <BarChart2 className="w-20 h-20 mx-auto mb-4" /> {/* Placeholder for the graph icon */}
                        <h1 className="text-6xl font-extrabold mb-2">SIMS</h1>
                        <p className="text-xl font-light">Stock Inventory Management System</p>
                    </div>
                </div>

                {/* Right Panel (Login Form) - Matches the white side */}
                <div className="w-full md:w-1/2 p-8 sm:p-12 lg:p-16">
                    <h2 className="text-4xl font-bold text-indigo-700 mb-8">Login</h2>
                    
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        
                        {/* Username Input */}
                        <div className="relative">
                            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                id="username"
                                name="username"
                                type="text"
                                placeholder="Username"
                                required
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full py-3 pl-10 pr-4 border-b border-gray-300 focus:border-indigo-500 focus:outline-none text-lg transition duration-150"
                            />
                        </div>

                        {/* Password Input */}
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                id="password"
                                name="password"
                                type="password"
                                placeholder="Password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full py-3 pl-10 pr-4 border-b border-gray-300 focus:border-indigo-500 focus:outline-none text-lg transition duration-150"
                            />
                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className="p-3 text-sm font-medium text-red-700 bg-red-100 rounded-lg" role="alert">
                                {error}
                            </div>
                        )}

                        {/* Submit Button (Purple Gradient) */}
                        <button
                            type="submit"
                            className="w-full flex justify-center py-3 px-4 rounded-xl text-lg font-medium text-white shadow-lg focus:outline-none focus:ring-4 focus:ring-indigo-300 transition duration-300 ease-in-out"
                            style={{ 
                                background: 'linear-gradient(90deg, #6366F1 0%, #8B5CF6 100%)', // Button purple gradient
                                transform: 'translateY(0)',
                            }}
                        >
                            Login
                        </button>
                    </form>
                    
                    {/* Register Link (Matches image text) */}
                    <div className="mt-6 text-center text-sm">
                        Don't have an account? <a href="#" className="font-medium text-indigo-600 hover:text-indigo-500">Register</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;