import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { userLogout } from '../../Redux/slice/auth.slice';

function Header() {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const auth = useSelector(state => state.auth);

    // Current logged in user
    const isAuth = auth?.auth;

    console.log(isAuth);

    const navbarData = [
        { name: 'Home', link: '/' },
        { name: 'Dashboard', link: '/dashboard' },
        { name: 'My Courses', link: '/' },
        { name: 'Leaderboard', link: '/' },
    ];

    const handleLogout = () => {

        dispatch(userLogout(isAuth?._id));

        navigate('/login');
    };

    return (
        <nav className="qm-nav">

            <div className="qm-logo">
                Quiz<span>Master</span>
            </div>

            <ul className="qm-nav-links">

                {navbarData.map((v, i) => (

                    <NavLink key={i} to={v.link}>
                        {v.name}
                    </NavLink>

                ))}

            </ul>

            {
                isAuth ?

                    <button
                        className="qm-btn-login"
                        onClick={handleLogout}
                    >
                        Log Out
                    </button>

                    :

                    <button
                        className="qm-btn-login"
                        onClick={() => navigate('/login')}
                    >
                        Login
                    </button>
            }

        </nav>
    );
}

export default Header;