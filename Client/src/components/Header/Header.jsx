import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { userLogout } from '../../Redux/slice/auth.slice';

function Header() {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const auth = useSelector(state => state.auth);


    const isAuth = auth?.auth;

    

  localStorage.setItem("user", JSON.stringify(auth.auth));

    console.log(isAuth);

    
    
    const navbarData = [
        { name: 'Home', link: '/' },
        { name: 'Dashboard', link: '/dashboard' },
        { name: 'My Courses', link: '/' },
        { name: 'Leaderboard', link: '/' },
    ];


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
                <NavLink> <button className="qm-btn-login" onClick={()=>dispatch(userLogout(isAuth._id))}> Log Out</button> </NavLink>
                    :
                <NavLink to={'/login'}> <button className="qm-btn-login">Login</button> </NavLink>
            }

        </nav>
    );
}

export default Header;