import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Private_routes(props) {
  const auth  = useSelector(state => state.auth);
  
  console.log(auth);
  
  // Wait for auth to initialize or check if user is admin
  // If not admin, redirect to home. If not logged in, to login.
  if (!auth) {
      return <Navigate to={'/login'} />;
  }
  
  return (
      auth?.auth?.role === 'admin' ? <Outlet /> : <Navigate to={'/'} />
  );
}

export default Private_routes;
