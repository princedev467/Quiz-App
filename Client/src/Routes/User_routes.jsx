import React from 'react';
import Auth from '../components/Auth';
import CourseSelection from '../components/CourseSelection';
import SectionList from '../components/SectionList';
import TakeQuiz from '../components/TakeQuiz';
import Dashboard from '../components/Dashboard';
import { Route, Routes } from 'react-router-dom';
import HomePage from '../components/Home/HomePage';

function User_routes(props) {
    return (
        <Routes>
            <Route path="/login" element={<Auth />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/course/:courseId" element={<SectionList />} />
            <Route path="/quiz/:quizId" element={<TakeQuiz />} />
            {/* <Route path="/" element={<CourseSelection />} /> */}
            <Route path="/" element={<HomePage />} />
        </Routes>
    );
}

export default User_routes;