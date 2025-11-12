import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../auth/Auth';

const EmployerPrivateRoute = () => {
    const { isAuthenticated, user, loading } = useAuth();
    const role = user?.registerAs;

    if (loading) {
        console.log('[employerPrivateRoute] AuthProvider still loading → waiting before auth check');
        return <div className="flex justify-center items-center h-screen">Loading route authentication...</div>;
    }

    if (!isAuthenticated) {
        console.log('[employerPrivateRoute] Not authenticated → redirecting to "/"');
        return <Navigate to="/" replace />;
    }

    if (role === 'employer') {
        console.log('[employerPrivateRoute] Authenticated as jobseeker → rendering route.');
        return <Outlet />;
    }
    console.log('[employerPrivateRoute] Authenticated but wrong role → redirecting to "/unauthorized"');
    return <Navigate to="/unauthorized" replace />;
};

export default EmployerPrivateRoute;
