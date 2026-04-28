import React, { useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getAllQuiz } from '../../../Redux/slice/quiz.slice';

const LanguageSelection = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { quizzes, isLoading } = useSelector(state => state.quiz);

  useEffect(() => {
    dispatch(getAllQuiz());
  }, [dispatch]);

  const handleLogout = () => {
    navigate('/login'); // Fixed to go to login instead of root
  };

  return (
    <div className="page-container" style={{ alignItems: 'flex-start' }}>
      <nav className="top-nav">
        <div className="logo">QuizApp</div>
        <button className="nav-logout" onClick={handleLogout}>Logout</button>
      </nav>

      <div className="language-page">
        <div className="page-header">
          <h1 className="page-title">Choose Your <span>Language</span></h1>
          <p className="page-subtitle">Select a programming language to start your quiz and test your knowledge.</p>
        </div>

        <div className="">
          {isLoading ? (
            <p style={{ textAlign: 'center', color: '#fff' }}>Loading languages...</p>
          ) : quizzes && quizzes.length > 0 ? (
            quizzes.map((quiz) => (
              <NavLink key={quiz._id} to={`/quiz/${quiz._id}`} style={{ textDecoration: 'none' }}>
                <div className='language_container'>
                  <div className='left_language_container'>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                      {quiz.name.charAt(0).toUpperCase()}
                    </div>
                    <div>{quiz.name}</div>
                  </div>
                  <div className='right_language_container'>
                    <div>{quiz.TotalMarks} Marks</div>
                  </div>
                </div>
              </NavLink>
            ))
          ) : (
            <p style={{ textAlign: 'center', color: '#fff' }}>No quizzes available. Ask an admin to create some!</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default LanguageSelection;
