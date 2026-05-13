import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from '../components/Admin/layout/Layout'
import Category from '../components/Admin/Category/Category';
import Dashboard from '../components/User/Dashboard/Dashboard';
import CourseSelection from '../components/User/Course/CourseSelection';
import Course from '../components/Admin/Course/Course';
import Section from '../components/Admin/Section/Section';
import Quiz from '../components/Admin/Quiz/Quiz';

function Admin_routes(props) {
    return (
      
        <Routes>
            <Route path='/' element={<Layout/>}>
            
                 <Route path='Dashboard' element ={<Dashboard/>}></Route>   
                 <Route path='category' element ={<Category/>}></Route>   
                 <Route path='course' element ={<Course/>}></Route>   
                 <Route path='section' element ={<Section/>}></Route>   
                 <Route path='quiz' element ={<Quiz/>}></Route>       
            </Route>        
    </Routes>
    
    );
}

export default Admin_routes;