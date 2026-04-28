import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGetQuizByCourseQuery } from '../../../Redux/Api/Quiz.Api';

const SectionList = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  
  // In our updated flow, "Quizzes" act as "Sections" belonging to a Course
  const { data: response, isLoading, error } = useGetQuizByCourseQuery(courseId);
  const sections = response?.data || [];

  return (
    <div className="page-container">
      <div style={{ marginBottom: '2rem' }}>
        <button 
          onClick={() => navigate('/')} 
          style={{ background: 'transparent', color: 'var(--text-secondary)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}
        >
          ← Back to Courses
        </button>
        <h1 className="page-title" style={{ fontSize: '2rem' }}>
          Course <span className="text-gradient">Sections</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>Select a section to begin the quiz.</p>
      </div>

      <div className="card-grid">
        {isLoading ? (
          <p style={{ textAlign: 'center', color: 'white', gridColumn: '1 / -1' }}>Loading sections...</p>
        ) : error ? (
          <p style={{ textAlign: 'center', color: 'var(--danger)', gridColumn: '1 / -1' }}>Error loading sections.</p>
        ) : sections.length > 0 ? (
          sections.map((section, index) => (
            <div 
              key={section._id} 
              className={`premium-card fade-in-up stagger-${(index % 4) + 1}`}
              onClick={() => navigate(`/quiz/${section._id}`)}
              style={{ borderLeft: '4px solid var(--primary)' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1.25rem' }}>{section.name}</h3>
                <span style={{ fontSize: '0.8rem', background: 'rgba(255,255,255,0.1)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                  {section.TotalMarks} Marks
                </span>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', flex: 1 }}>
                Test your knowledge on this topic.
              </p>
              <div style={{ marginTop: '1.5rem', textAlign: 'right' }}>
                <span style={{ color: 'var(--primary)', fontWeight: 'bold', fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                  Start Quiz <span style={{ background: 'rgba(99, 102, 241, 0.2)', width: '24px', height: '24px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>→</span>
                </span>
              </div>
            </div>
          ))
        ) : (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', background: 'var(--card-bg)', borderRadius: '20px' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>No sections found for this course.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SectionList;
