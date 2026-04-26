import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from '../components/Admin/AdminLayout';
import Language from '../components/Admin/Language';
import Content from '../components/Admin/Content';

function Admin_routes(props) {
    return (
        <Routes>
            <Route path="/" element={<AdminLayout />}>
                <Route index element={<Navigate to="language" replace />} />
                <Route path="language" element={<Language />} />
                <Route path="content" element={<Content />} />
            </Route>
        </Routes>
    );
}

export default Admin_routes;