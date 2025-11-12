import React from 'react'
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../auth/Auth';

const AgencyPrivateRoute = () => {
    const { isAuthenticated, user, loading } = useAuth();
    const role = user?.registerAs;

    if (loading) {
        console.log('[agencyPrivateRoute] AuthProvider still loading → waiting before auth check');
        return <div className="flex justify-center items-center h-screen">Loading route authentication...</div>;
    }

    if (!isAuthenticated) {
        console.log('[agencyPrivateRoute] Not authenticated → redirecting to "/"');
        return <Navigate to="/" replace />;
    }

    if (role === 'agency') {
        console.log('[agencyPrivateRoute] Authenticated as jobseeker → rendering route.');
        return <Outlet />;
    }
    console.log('[agencyPrivateRoute] Authenticated but wrong role → redirecting to "/unauthorized"');
    return <Navigate to="/unauthorized" replace />;
}

export default AgencyPrivateRoute