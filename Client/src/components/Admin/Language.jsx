import React, { useState } from 'react';
import { useAddCourseMutation, useGetCourseQuery } from '../../Redux/Api/Course.Api';
import { useAddquizMutation, useGetquizQuery } from '../../Redux/Api/Quiz.Api';

const Language = () => {
    const { data: courseRes } = useGetCourseQuery();
    const { data: quizRes } = useGetquizQuery();
    
    const [addCourse, { isLoading: isCourseLoading }] = useAddCourseMutation();
    const [addQuiz, { isLoading: isQuizLoading }] = useAddquizMutation();

    const [courseData, setCourseData] = useState({ name: '', description: '', week: '' });
    const [quizData, setQuizData] = useState({ name: '', TotalMarks: '', course: '' });

    const handleCourseSubmit = async (e) => {
        e.preventDefault();
        const fd = new FormData();
        fd.append('name', courseData.name);
        fd.append('description', courseData.description);
        fd.append('week', courseData.week);
        await addCourse(fd);
        setCourseData({ name: '', description: '', week: '' });
    };

    const handleQuizSubmit = async (e) => {
        e.preventDefault();
        await addQuiz({
            name: quizData.name,
            TotalMarks: Number(quizData.TotalMarks),
            course: quizData.course,
            isActive: true
        });
        setQuizData({ name: '', TotalMarks: '', course: '' });
    };

    const courses = courseRes?.data || [];
    const quizzes = quizRes?.data || [];

    return (
        <div className="fade-in-up" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            {/* Create Course Form */}
            <div className="glass-card" style={{ padding: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Create Course</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Add a new root course category.</p>
                
                <form onSubmit={handleCourseSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Course Name</label>
                        <input type="text" className="premium-input" value={courseData.name} onChange={e => setCourseData({...courseData, name: e.target.value})} required />
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Description</label>
                        <input type="text" className="premium-input" value={courseData.description} onChange={e => setCourseData({...courseData, description: e.target.value})} required />
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Duration (Weeks)</label>
                        <input type="number" className="premium-input" value={courseData.week} onChange={e => setCourseData({...courseData, week: e.target.value})} required />
                    </div>
                    <button type="submit" className="btn-primary" disabled={isCourseLoading} style={{ marginTop: '1rem' }}>
                        {isCourseLoading ? 'Creating...' : 'Create Course'}
                    </button>
                </form>
            </div>

            {/* Create Section Form */}
            <div className="glass-card" style={{ padding: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Create Section (Quiz)</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Add a section to a specific course.</p>
                
                <form onSubmit={handleQuizSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Select Course</label>
                        <select className="premium-input" value={quizData.course} onChange={e => setQuizData({...quizData, course: e.target.value})} required style={{ cursor: 'pointer' }}>
                            <option value="" disabled>Select a course...</option>
                            {courses.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                        </select>
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Section Name</label>
                        <input type="text" className="premium-input" value={quizData.name} onChange={e => setQuizData({...quizData, name: e.target.value})} required />
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Total Marks</label>
                        <input type="number" className="premium-input" value={quizData.TotalMarks} onChange={e => setQuizData({...quizData, TotalMarks: e.target.value})} required />
                    </div>
                    <button type="submit" className="btn-primary" disabled={isQuizLoading} style={{ marginTop: '1rem' }}>
                        {isQuizLoading ? 'Creating...' : 'Create Section'}
                    </button>
                </form>
            </div>
            
            {/* List Overview */}
            <div className="glass-card" style={{ gridColumn: '1 / -1', padding: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Overview</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
                    {courses.map(course => (
                        <div key={course._id} style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.03)', borderRadius: '16px', border: '1px solid var(--card-border)' }}>
                            <h3 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>{course.name}</h3>
                            <ul style={{ listStyle: 'none', paddingLeft: '0.5rem' }}>
                                {quizzes.filter(q => q.course === course._id || q.course?._id === course._id).map(q => (
                                    <li key={q._id} style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <span style={{ color: '#10b981' }}>•</span> {q.name} ({q.TotalMarks} Marks)
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Language;
