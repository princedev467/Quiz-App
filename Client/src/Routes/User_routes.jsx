import React, { useEffect } from 'react';
import CourseSelection from '../components/User/Course/CourseSelection';
import SectionList from '../components/User/Section/SectionList';
import TakeQuiz from '../components/User/Quiz/TakeQuiz';
import Dashboard from '../components/User/Dashboard/Dashboard';
import { Route, Routes } from 'react-router-dom';
import HomePage from '../components/Home/HomePage';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import Auth from '../components/User/Auth/Auth';
import { useDispatch, useSelector } from 'react-redux';
import { userCheck } from '../Redux/slice/auth.slice';


function User_routes(props) {
     const dispatch=useDispatch();


     useEffect(() => {
  
      dispatch(userCheck())
    
    }, []);
     
    return (
        <div>
         <Header />
        <Routes>
              <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<Auth />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/course/:courseId" element={<SectionList />} />
            <Route path="/quiz/:quizId" element={<TakeQuiz />} />
            {/* <Route path="/" element={<CourseSelection />} /> */}
          
        </Routes>
        <Footer />
        </div>
    );
}

export default User_routes;