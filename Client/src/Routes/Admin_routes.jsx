import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from '../components/Admin/AdminLayout';
import Language from '../components/Admin/Language';
import Content from '../components/Admin/Content';

function Admin_routes(props) {
    return (
        <Routes>
            
                <Route path="/language" element={<Language />} />
                <Route path="/content" element={<Content />} />
          
        </Routes>
    );
}

export default Admin_routes;