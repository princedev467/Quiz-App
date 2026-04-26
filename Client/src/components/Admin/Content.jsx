import React, { useState } from 'react';
import { useGetCourseQuery } from '../../Redux/Api/Course.Api';
import { useGetquizQuery } from '../../Redux/Api/Quiz.Api';
import { useAddquizContentMutation, useGetquizContentQuery } from '../../Redux/Api/QuizContent.Api';

const Content = () => {
    const { data: courseRes } = useGetCourseQuery();
    const { data: quizRes } = useGetquizQuery();
    const { data: contentRes } = useGetquizContentQuery();
    
    const [addContent, { isLoading }] = useAddquizContentMutation();

    const [selectedCourse, setSelectedCourse] = useState('');
    const [contentData, setContentData] = useState({
        quiz: '',
        question: '',
        options: ['', '', '', ''],
        correctAnswer: '',
        isActive: true
    });

    const courses = courseRes?.data || [];
    const quizzes = quizRes?.data || [];
    const contents = contentRes?.data || [];

    // Filter sections based on selected course
    const filteredQuizzes = quizzes.filter(q => q.course === selectedCourse || q.course?._id === selectedCourse);

    const handleOptionChange = (index, value) => {
        const newOptions = [...contentData.options];
        newOptions[index] = value;
        setContentData({ ...contentData, options: newOptions });
        // Reset correct answer if the selected option changes
        if (contentData.correctAnswer && !newOptions.includes(contentData.correctAnswer)) {
            setContentData(prev => ({ ...prev, correctAnswer: '' }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!contentData.correctAnswer) {
            alert("Please select a correct answer.");
            return;
        }

        await addContent(contentData);
        
        // Reset form but keep selected section
        setContentData({
            ...contentData,
            question: '',
            options: ['', '', '', ''],
            correctAnswer: ''
        });
    };

    return (
        <div className="fade-in-up" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            {/* Create Content Form */}
            <div className="glass-card" style={{ padding: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Add Question</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Add questions and options to a section.</p>
                
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <div style={{ flex: 1 }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Filter by Course</label>
                            <select className="premium-input" value={selectedCourse} onChange={e => {
                                setSelectedCourse(e.target.value);
                                setContentData({...contentData, quiz: ''}); // reset quiz selection
                            }} style={{ cursor: 'pointer' }}>
                                <option value="">All Courses...</option>
                                {courses.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                            </select>
                        </div>
                        
                        <div style={{ flex: 1 }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Select Section <span style={{color:'var(--danger)'}}>*</span></label>
                            <select className="premium-input" value={contentData.quiz} onChange={e => setContentData({...contentData, quiz: e.target.value})} required style={{ cursor: 'pointer' }}>
                                <option value="" disabled>Select a section...</option>
                                {filteredQuizzes.map(q => <option key={q._id} value={q._id}>{q.name}</option>)}
                            </select>
                        </div>
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Question <span style={{color:'var(--danger)'}}>*</span></label>
                        <textarea className="premium-input" value={contentData.question} onChange={e => setContentData({...contentData, question: e.target.value})} required rows="3" placeholder="Enter the question text..." />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Options <span style={{color:'var(--danger)'}}>*</span></label>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            {contentData.options.map((opt, i) => (
                                <input 
                                    key={i} 
                                    type="text" 
                                    className="premium-input" 
                                    placeholder={`Option ${String.fromCharCode(65 + i)}`}
                                    value={opt} 
                                    onChange={e => handleOptionChange(i, e.target.value)} 
                                    required 
                                />
                            ))}
                        </div>
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Correct Answer <span style={{color:'var(--danger)'}}>*</span></label>
                        <select className="premium-input" value={contentData.correctAnswer} onChange={e => setContentData({...contentData, correctAnswer: e.target.value})} required style={{ cursor: 'pointer', border: '1px solid var(--primary)' }}>
                            <option value="" disabled>Select the correct option...</option>
                            {contentData.options.map((opt, i) => (
                                opt.trim() !== '' && <option key={i} value={opt}>Option {String.fromCharCode(65 + i)}: {opt}</option>
                            ))}
                        </select>
                        <small style={{ color: 'var(--text-secondary)', marginTop: '0.5rem', display: 'block' }}>Ensure options are filled before selecting the correct answer.</small>
                    </div>

                    <button type="submit" className="btn-primary" disabled={isLoading || !contentData.quiz} style={{ marginTop: '1rem' }}>
                        {isLoading ? 'Saving...' : 'Save Question'}
                    </button>
                </form>
            </div>

            {/* Questions Overview */}
            <div className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Recently Added</h2>
                
                <div style={{ flex: 1, overflowY: 'auto', paddingRight: '0.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {contents.length === 0 ? (
                        <p style={{ color: 'var(--text-secondary)' }}>No questions added yet.</p>
                    ) : (
                        [...contents].reverse().slice(0, 10).map((item, idx) => (
                            <div key={item._id} style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.03)', borderRadius: '16px', border: '1px solid var(--card-border)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                                    <span style={{ fontSize: '0.8rem', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                                        Section ID: {item.quiz?.name || item.quiz}
                                    </span>
                                </div>
                                <h4 style={{ fontSize: '1.1rem', marginBottom: '1rem', lineHeight: '1.4' }}>{item.question}</h4>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                                    {item.options.map((opt, i) => (
                                        <div key={i} style={{ 
                                            fontSize: '0.9rem', 
                                            padding: '0.5rem', 
                                            borderRadius: '8px', 
                                            background: opt === item.correctAnswer ? 'rgba(16, 185, 129, 0.1)' : 'rgba(255,255,255,0.05)',
                                            color: opt === item.correctAnswer ? '#10b981' : 'var(--text-secondary)',
                                            border: opt === item.correctAnswer ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid transparent'
                                        }}>
                                            {String.fromCharCode(65 + i)}. {opt}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default Content;
