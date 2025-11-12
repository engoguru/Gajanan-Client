import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../auth/Auth';

const CollegePrivateRoute = () => {
    const { isAuthenticated, user, loading } = useAuth();
    const role = user?.registerAs;

    if (loading) {
        console.log('[collegePrivateRoute] AuthProvider still loading → waiting before auth check');
        return <div className="flex justify-center items-center h-screen">Loading route authentication...</div>;
    }

    if (!isAuthenticated) {
        console.log('[collegePrivateRoute] Not authenticated → redirecting to "/"');
        return <Navigate to="/" replace />;
    }

    if (role === 'college') {
        console.log('[collegePrivateRoute] Authenticated as jobseeker → rendering route.');
        return <Outlet />;
    }
    console.log('[collegePrivateRoute] Authenticated but wrong role → redirecting to "/unauthorized"');
    return <Navigate to="/unauthorized" replace />;
};

export default CollegePrivateRoute;
