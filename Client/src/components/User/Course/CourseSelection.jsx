import React, { useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useGetCourseQuery } from '../../../Redux/Api/Course.Api';

const CourseSelection = () => {
  const navigate = useNavigate();
  const { data: response, isLoading, error } = useGetCourseQuery();
  const courses = response?.data || [];

  return (
    <div className="page-container" style={{ paddingTop: '1rem' }}>
      {/* Hero Section */}
      <div style={{
        borderRadius: '24px',
        padding: '4rem 2rem',
        textAlign: 'center',
        marginBottom: '4rem',
        boxShadow:'0 0 10px 0 rgba(0,0,0,0.2)',
        border: '1px solid rgba(255,255,255,0.1)',
        position: 'relative',
        overflow: 'hidden'
      }} className="fade-in-up">
        {/* Decorative background circles */}
        <div style={{ position: 'absolute', top: '-50px', left: '-50px', width: '200px', height: '200px', background: 'var(--primary)', borderRadius: '50%', filter: 'blur(80px)', opacity: 0.5 }}></div>
        <div style={{ position: 'absolute', bottom: '-50px', right: '-50px', width: '200px', height: '200px', background: 'var(--secondary)', borderRadius: '50%', filter: 'blur(80px)', opacity: 0.3 }}></div>
        
        <h1 className="page-title" style={{ fontSize: '3.5rem', marginBottom: '1.5rem', position: 'relative', zIndex: 1 }}>
          Master New <span className="text-gradient">Skills</span>
        </h1>
        <p style={{ color: 'var( --card-bg)', fontSize: '1.25rem', maxWidth: '700px', margin: '0 auto', position: 'relative', zIndex: 1, lineHeight: '1.6' }}>
          Select a premium course below to dive into expertly crafted sections and test your knowledge through interactive quizzes.
        </p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: '700' }}>Available Courses</h2>
        <span style={{ background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)', padding: '0.5rem 1rem', borderRadius: '12px', fontSize: '0.9rem', fontWeight: 'bold' }}>
          {courses.length} Courses Found
        </span>
      </div>

      <div className="card-grid">
        {isLoading ? (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem' }}>
            <div style={{ width: '50px', height: '50px', border: '4px solid rgba(255,255,255,0.1)', borderTopColor: 'var(--primary)', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 1rem' }}></div>
            <p style={{ color: 'var(--text-secondary)' }}>Loading premium courses...</p>
          </div>
        ) : error ? (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid #ef4444', borderRadius: '16px' }}>
            <p style={{ color: '#ef4444', fontSize: '1.1rem' }}>Failed to load courses. Please try again later.</p>
          </div>
        ) : courses.length > 0 ? (
          courses.map((course, index) => (
            <div 
              key={course._id} 
              className={`premium-card fade-in-up stagger-${(index % 4) + 1}`}
              onClick={() => navigate(`/course/${course._id}`)}
              style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <div className="card-icon-wrapper" style={{ margin: 0, background: 'linear-gradient(135deg, #6366f1, #a855f7)', color: 'white', width: '50px', height: '50px', fontSize: '1.5rem', boxShadow: '0 4px 14px rgba(99, 102, 241, 0.4)' }}>
                  🚀
                </div>
                <h3 style={{ fontSize: '1.4rem', margin: 0 }}>{course.name}</h3>
              </div>
              
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '2rem', flex: 1, lineHeight: '1.6' }}>
                {course.description || 'Comprehensive learning modules and interactive assessments designed for mastery.'}
              </p>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1.5rem', borderTop: '1px solid var(--card-border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '1.2rem' }}>⏱️</span>
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: '500' }}>
                    {course.week ? `${course.week} Weeks` : 'Self-paced'}
                  </span>
                </div>
                <button className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', borderRadius: '10px' }}>
                  Start Learning
                </button>
              </div>
            </div>
          ))
        ) : (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem', background: 'var(--card-bg)', borderRadius: '24px', border: '1px dashed var(--card-border)' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📭</div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>No Courses Yet</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Administrators are currently preparing the course catalog.</p>
          </div>
        )}
      </div>
      
      <style>{`
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

export default CourseSelection;
