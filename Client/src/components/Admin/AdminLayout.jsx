import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

const AdminLayout = () => {
    return (
        <div className="page-container" style={{ padding: '2rem 5%' }}>
            <div style={{ marginBottom: '2rem' }}>
                <h1 className="page-title" style={{ fontSize: '2.5rem' }}>
                    Admin <span className="text-gradient">Hub</span>
                </h1>
                <p style={{ color: 'var(--text-secondary)' }}>Manage your courses, sections, and quiz contents.</p>
            </div>
            
            <nav className="admin-tabs">
                <NavLink 
                    to="/admin/language" 
                    className={({ isActive }) => `admin-tab ${isActive ? 'active' : ''}`}
                >
                    Manage Courses & Sections
                </NavLink>
                <NavLink 
                    to="/admin/content" 
                    className={({ isActive }) => `admin-tab ${isActive ? 'active' : ''}`}
                >
                    Manage Content
                </NavLink>
            </nav>
            
            <main>
                <Outlet />
            </main>
        </div>
    );
};

export default AdminLayout;
