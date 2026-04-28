import React from 'react';
import { useLocation } from 'react-router-dom';

const Footer = () => {
    const location = useLocation();

    if (location.pathname === '/login' || location.pathname.startsWith('/admin')) return null;

    return (
        <footer style={{ 
            marginTop: 'auto', 
            padding: '2rem', 
            textAlign: 'center',
            borderTop: '1px solid var(--card-border)',
            background: 'rgb(0, 0, 0)'
        }}>
            <div style={{ marginBottom: '1rem' }}>
                <span className="qm-logo" style={{ color:'var(--teal)',fontSize: '1.2rem', fontWeight: 'extrabold' }}>QuizMaster</span>
            </div>
            <p style={{ color: 'var(--teal-light)', fontSize: '0.9rem' }}>
                &copy; {new Date().getFullYear()} QuizMaster Platform. All rights reserved.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '1rem' }}>
                <span style={{ color: 'var(--teal-light)', cursor: 'pointer', fontSize: '0.85rem', transition: 'color 0.3s' }} onMouseOver={e => e.target.style.color='white'} onMouseOut={e => e.target.style.color='var(--teal-light)'}>Privacy Policy</span>
                <span style={{ color: 'var(--teal-light)', cursor: 'pointer', fontSize: '0.85rem', transition: 'color 0.3s' }} onMouseOver={e => e.target.style.color='white'} onMouseOut={e => e.target.style.color='var(--teal-light)'}>Terms of Service</span>
            </div>
        </footer>
    );
};

export default Footer;
