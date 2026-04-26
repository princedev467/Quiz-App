import React from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const Header = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = async () => {
        if (user && user._id) {
            await logout(user._id);
        }
        navigate('/login');
    };

    const navbarData=[
        {name:'Home',link:'/'},
        {name:'Dashboard',link:'/dashboard'},
        {name:'My Courses',link:'/'},
        {name:'Leaderboard',link:'/'},

    ];

    if (location.pathname === '/login') return null;

    return (
       <nav className="qm-nav">
        <div className="qm-logo">
          Quiz<span>Master</span>
        </div>
        <ul className="qm-nav-links">
          {navbarData?.map((v) => (
            <NavLink key={v}  to={v.link} >
              <a href="#" className={v === "Home" ? "active" : ""}>
                {v.name}
              </a>
            </NavLink>
          ))}
        </ul>
        <button className="qm-btn-login">Login</button>
      </nav>
    );
};

export default Header;
