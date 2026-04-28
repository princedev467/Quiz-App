import React, { useEffect, useState } from 'react';
import { useGetCourseQuery } from '../../../Redux/Api/Course.Api';
import { useGetquizQuery } from '../../../Redux/Api/Quiz.Api';

const Dashboard = () => {
  const { data: courseRes } = useGetCourseQuery();
  const { data: quizRes } = useGetquizQuery();
  
  const [completedQuizzes, setCompletedQuizzes] = useState([]);
  
  useEffect(() => {
    const completed = JSON.parse(localStorage.getItem('completed_quizzes') || '[]');
    setCompletedQuizzes(completed);
  }, []);

  const courses = courseRes?.data || [];
  const quizzes = quizRes?.data || [];

  return (
    <div className="page-container">
      <div style={{ marginBottom: '3rem' }}>
        <h1 className="page-title" style={{ fontSize: '2.5rem' }}>
          Your <span className="text-gradient">Dashboard</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>Track your learning progress across all courses.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {courses.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)' }}>No courses enrolled yet.</p>
        ) : (
          courses.map(course => {
            const courseQuizzes = quizzes.filter(q => q.course?._id === course._id || q.course === course._id);
            if (courseQuizzes.length === 0) return null; // Skip courses with no sections

            const completedCount = courseQuizzes.filter(q => completedQuizzes.includes(q._id)).length;
            const progress = courseQuizzes.length > 0 ? completedCount / courseQuizzes.length : 0;
            const percentage = Math.round(progress * 100);

            return (
              <div key={course._id} className="glass-card fade-in-up" style={{ padding: '2rem', display: 'flex', alignItems: 'center', gap: '3rem' }}>
                <div className="circular-progress" style={{ '--progress': progress }}>
                  <div className="progress-value">{percentage}%</div>
                </div>
                
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{course.name}</h3>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                    {completedCount} of {courseQuizzes.length} sections completed
                  </p>
                  
                  {/* Mini visual indicator of sections */}
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {courseQuizzes.map((quiz, i) => (
                      <div 
                        key={quiz._id}
                        title={quiz.name}
                        style={{
                          width: '30px', 
                          height: '30px', 
                          borderRadius: '8px',
                          background: completedQuizzes.includes(quiz._id) ? 'var(--primary)' : 'rgba(255,255,255,0.1)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '0.75rem',
                          fontWeight: 'bold',
                          color: completedQuizzes.includes(quiz._id) ? 'white' : 'var(--text-secondary)'
                        }}
                      >
                        {i + 1}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Dashboard;
