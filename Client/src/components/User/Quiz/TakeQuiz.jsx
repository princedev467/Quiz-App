import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGetquizContentQuery } from '../../../Redux/Api/QuizContent.Api';

const TakeQuiz = () => {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const { data: response, isLoading, error } = useGetquizContentQuery();
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const allQuestions = response?.data || [];
  const questions = allQuestions.filter(q => q.quiz === quizId && q.isActive);

  const progressPercentage = questions.length > 0 ? ((currentQuestionIndex) / questions.length) * 100 : 0;

  const handleAnswerClick = (option) => {
    if (isAnswered) return;
    
    setSelectedAnswer(option);
    setIsAnswered(true);
    
    const currentQuestion = questions[currentQuestionIndex];
    const isCorrect = option === currentQuestion.correctAnswer;
    
    if (isCorrect) {
      setScore(prev => prev + 1);
    }

    setTimeout(() => {
      const nextQuestion = currentQuestionIndex + 1;
      if (nextQuestion < questions.length) {
        setCurrentQuestionIndex(nextQuestion);
        setSelectedAnswer(null);
        setIsAnswered(false);
      } else {
        // Save to dashboard completed list in localStorage
        const completed = JSON.parse(localStorage.getItem('completed_quizzes') || '[]');
        if (!completed.includes(quizId)) {
          completed.push(quizId);
          localStorage.setItem('completed_quizzes', JSON.stringify(completed));
        }
        setShowScore(true);
      }
    }, 1500); // Wait 1.5s to show feedback before moving on
  };

  if (isLoading) return <div className="page-container centered"><p style={{color:'white'}}>Loading Quiz...</p></div>;
  if (error) return <div className="page-container centered"><p style={{color:'var(--danger)'}}>Error loading quiz content.</p></div>;

  if (!questions || questions.length === 0) {
    return (
      <div className="page-container centered">
        <div className="glass-card" style={{ textAlign: 'center', padding: '3rem' }}>
          <h2>No questions available for this section yet!</h2>
          <button className="btn-primary" onClick={() => navigate(-1)} style={{ marginTop: '2rem' }}>
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const getOptionLabel = (index) => String.fromCharCode(65 + index); // A, B, C, D...

  return (
    <div className="page-container centered" style={{ maxWidth: '800px' }}>
      <div className="glass-card" style={{ width: '100%', padding: '3rem', position: 'relative', overflow: 'hidden' }}>
        
        {showScore ? (
          <div className="fade-in-up" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
            <h2 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Section Completed!</h2>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              You scored <strong style={{ color: 'white', fontSize: '1.5rem' }}>{score}</strong> out of {questions.length}
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button className="btn-primary" onClick={() => navigate('/dashboard')} style={{ padding: '1rem 2rem' }}>
                View Dashboard
              </button>
              <button 
                onClick={() => navigate('/')} 
                style={{ padding: '1rem 2rem', background: 'transparent', border: '1px solid var(--card-border)', borderRadius: '14px', color: 'white' }}
              >
                Explore More
              </button>
            </div>
          </div>
        ) : (
          <div className="fade-in-up" key={currentQuestionIndex}>
            {/* Progress Bar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              <span>Question {currentQuestionIndex + 1} of {questions.length}</span>
              <span>Score: {score}</span>
            </div>
            <div className="quiz-progress-bar">
              <div className="quiz-progress-fill" style={{ width: `${progressPercentage}%` }}></div>
            </div>

            {/* Question */}
            <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem', lineHeight: '1.4' }}>
              {questions[currentQuestionIndex].question}
            </h3>

            {/* Options */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {questions[currentQuestionIndex].options.map((option, index) => {
                let btnClass = "answer-btn";
                if (isAnswered) {
                  if (option === questions[currentQuestionIndex].correctAnswer) {
                    btnClass += " correct";
                  } else if (option === selectedAnswer) {
                    btnClass += " incorrect";
                  }
                } else if (selectedAnswer === option) {
                  btnClass += " selected"; // In case we want a selected state before confirming
                }

                return (
                  <button
                    key={index}
                    className={btnClass}
                    onClick={() => handleAnswerClick(option)}
                    disabled={isAnswered}
                  >
                    <span className="answer-letter">{getOptionLabel(index)}</span>
                    <span style={{ flex: 1 }}>{option}</span>
                    {isAnswered && option === questions[currentQuestionIndex].correctAnswer && (
                      <span style={{ color: '#10b981' }}>✓</span>
                    )}
                    {isAnswered && option === selectedAnswer && option !== questions[currentQuestionIndex].correctAnswer && (
                      <span style={{ color: '#ef4444' }}>✗</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TakeQuiz;
