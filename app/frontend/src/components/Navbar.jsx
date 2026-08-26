import { Link } from 'react-router-dom';
import './Navbar.css';
import { useEffect, useState } from 'react';
import { jwtDecode } from 'jwt-decode';
import axios from 'axios';

import RegisterModal from "../components/RegisterModal.jsx"

import { IoIosClose, IoIosSearch } from "react-icons/io";
import { FaUserCircle } from "react-icons/fa";
import { MdKeyboardArrowDown } from "react-icons/md";

function Navbar() {
    const [showLogin, setShowLogin] = useState(false);
    const [showRegister, setShowRegister] = useState(false);

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [user, setUser] = useState(null);
    const [userLogged, setUserLogged] = useState(false);

     useEffect(() => {
        try {
            const token = localStorage.getItem('token');
            if (token) {
                const decoded = jwtDecode(token);
                setUser(decoded);
                setUserLogged(true);
            }
        } catch(err) {
            localStorage.removeItem('token');
        }
        
    }, []);

    function handleLogin() {
        axios.post('http://localhost:3000/users/login', { username, password })
            .then(res => {
                const token = res.data;
                localStorage.setItem('token', token);
                const decoded = jwtDecode(token);
                setUser(decoded);
                setUserLogged(true);
                setShowLogin(false);
            })
            .catch(err => {
                console.log(err);
                alert(err.response?.data?.error || 'Error!');
            });
    }

    const [showDropdown, setShowDropdown] = useState(false);

    function handleLogout() {
        setUserLogged(false);
        setUser(null);
        localStorage.removeItem('token');
    }

    function handleSearch() {

    }

    return (
        <div className="navbar">
            <Link to="/"><h4 id='logo'>Peak Music</h4></Link>

            <section className={showLogin ? 'navbar-functions hidden' : 'navbar-functions'}>
                {!userLogged && !showLogin && <Link onClick={() => setShowLogin(!showLogin)}>Log In</Link>}
                {!userLogged && !showLogin && <Link onClick={() => setShowRegister(!showRegister)}>Create Account</Link>}
                {userLogged && (
                    <section id='user-block' onMouseEnter={() => setShowDropdown(true)}
                                             onMouseLeave={() => setShowDropdown(false)}>
                        <FaUserCircle className='profile-pic'/>
                        <p>{user.username}</p>
                        <MdKeyboardArrowDown id='dropdown'/>

                        {showDropdown && (
                            <div id='dropdown-menu'>
                                <Link to={`/profile/${user.id}`}>Profile</Link>
                                <Link to="/lists">My Lists</Link>
                                <p onClick={handleLogout}>Sign Out</p>
                            </div>
                        )}
                    </section>
                )}

                <Link to="/discover">Discover</Link>
                <Link to="/lists">Lists</Link>
                <div className="search-container">
                    <IoIosSearch className="search-icon" onClick={handleSearch} />
                    <input type="text" placeholder="Search..." />
                </div>
            </section>

            {showLogin && (
                <div className='login-form'>
                    <IoIosClose onClick={() => setShowLogin(false)} />
                    <input type='text' placeholder='Username' maxLength='30' value={username} onChange={e => setUsername(e.target.value)} />
                    <input type='password' placeholder='Password' maxLength='30' value={password} onChange={e => setPassword(e.target.value)} />
                    <button type='submit' onClick={handleLogin}>Log In</button>
                </div>
            )}

            {showRegister && (
                <div className="modal-overlay" onClick={() => setShowRegister(false)}>
                    <div onClick={e => e.stopPropagation()}>
                        <RegisterModal onClose={() => setShowRegister(false)} />
                    </div>
                </div>
            )}

            
        </div>
    );
}

export default Navbar;