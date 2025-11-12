import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../auth/Auth';

const JobseekerPrivateRoute = () => {
  const { isAuthenticated, user, loading } = useAuth();
  const role = user?.registerAs

  if (loading) {
    console.log('[JobseekerPrivateRoute] AuthProvider still loading → waiting before auth check');
    return <div className="flex justify-center items-center h-screen">Loading route authentication...</div>;
  }

  if (!isAuthenticated) {
    console.log('[JobseekerPrivateRoute] Not authenticated → redirecting to "/"');
    return <Navigate to="/" replace />;
  }

  if (role === 'jobseeker') {
    console.log('[JobseekerPrivateRoute] Authenticated as jobseeker → rendering route.');
    return <Outlet />;
  }

  console.log('[JobseekerPrivateRoute] Authenticated but wrong role → redirecting to "/unauthorized"');
  return <Navigate to="/" replace />;
};

export default JobseekerPrivateRoute;
