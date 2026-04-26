import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [isOtp, setIsOtp] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', otp: '' });
  
  const navigate = useNavigate();
  const { login, register, verifyOtp, isLoading } = useAuth();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (isOtp) {
      const res = await verifyOtp({ email: formData.email, OTP: formData.otp });
      if (res?.payload?._id || res?.payload?.success) {
          setIsOtp(false);
          setIsLogin(true); 
      }
      return;
    }

    if (isLogin) {
      const res = await login({ email: formData.email, password: formData.password });
      if (res?.payload?._id || res?.payload?.success) {
        navigate('/');
      }
    } else {
      const res = await register({ name: formData.name, email: formData.email, password: formData.password });
      if (res?.payload?._id || res?.payload?.success) {
        setIsOtp(true);
      }
    }
  };

  return (
    <div className="page-container centered">
      <div className="auth-wrapper">
        <div className="auth-sidebar">
          <h1 style={{ color: 'white', fontSize: '3rem', marginBottom: '1rem', position: 'relative', zIndex: 1 }}>
            Quiz<span style={{ color: '#a855f7' }}>Master</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.2rem', lineHeight: '1.6', position: 'relative', zIndex: 1 }}>
            {isLogin 
              ? "Welcome back! Ready to continue your learning journey and test your knowledge?"
              : "Join our platform to access premium courses, track your progress, and master new skills."}
          </p>
        </div>

        <div className="auth-main">
          <div style={{ marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
              {isOtp ? 'Verify OTP' : isLogin ? 'Sign In' : 'Create Account'}
            </h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              {isOtp ? 'Enter the OTP sent to your email' : isLogin ? 'Enter your details to access your account' : 'Fill in the details to get started'}
            </p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {isOtp ? (
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>OTP Code</label>
                <input type="text" id="otp" className="premium-input" placeholder="123456" value={formData.otp} onChange={handleChange} required />
              </div>
            ) : (
              <>
                {!isLogin && (
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Full Name</label>
                    <input type="text" id="name" className="premium-input" placeholder="John Doe" value={formData.name} onChange={handleChange} required />
                  </div>
                )}
                
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Email Address</label>
                  <input type="email" id="email" className="premium-input" placeholder="john@example.com" value={formData.email} onChange={handleChange} required />
                </div>
                
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Password</label>
                  <input type="password" id="password" className="premium-input" placeholder="••••••••" value={formData.password} onChange={handleChange} required />
                </div>
              </>
            )}

            <button type="submit" className="btn-primary" disabled={isLoading} style={{ marginTop: '1rem', width: '100%' }}>
              {isLoading ? 'Processing...' : isOtp ? 'Verify & Continue' : isLogin ? 'Sign In' : 'Create Account'}
              <div className="btn-glow"></div>
            </button>
          </form>

          {!isOtp && (
            <div style={{ marginTop: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
              <p>
                {isLogin ? "Don't have an account? " : "Already have an account? "}
                <span 
                  onClick={() => setIsLogin(!isLogin)} 
                  style={{ color: 'var(--primary)', cursor: 'pointer', fontWeight: '600' }}
                >
                  {isLogin ? 'Sign Up' : 'Sign In'}
                </span>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Auth;
