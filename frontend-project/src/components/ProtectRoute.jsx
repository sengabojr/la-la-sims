// frontend-project/src/components/ProtectRoute.js

import React, { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import axios from 'axios';

// The backend endpoint used to verify the token (we will create this endpoint next!)
const VERIFY_URL = 'http://localhost:5000/api/test-protected'; 

const ProtectRoute = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const verifyToken = async () => {
            try {
                // Axios will automatically send the 'jwt' cookie with this request
                await axios.get(VERIFY_URL, { withCredentials: true }); 
                setIsAuthenticated(true);
            } catch (error) {
                // Token failed (401 Unauthorized)
                setIsAuthenticated(false);
            } finally {
                setIsLoading(false);
            }
        };

        verifyToken();
    }, []);

    if (isLoading) {
        // Simple loading spinner while checking auth status
        return <div className="flex justify-center items-center h-screen text-xl font-medium">Loading...</div>;
    }

    // If authenticated, render the child routes (the dashboard layout)
    // If not authenticated, redirect them back to the login page
    return isAuthenticated ? <Outlet /> : <Navigate to="/" />;
};

export default ProtectRoute;