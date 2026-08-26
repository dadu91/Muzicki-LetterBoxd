import axios from 'axios';

import './RegisterModal.css';
import { useState } from 'react';

import { IoIosClose } from "react-icons/io";

function RegisterModal({onClose}) {
    const [email, setEmail] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [passwordRepeat, setPasswordRepeat] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (password !== passwordRepeat)
            return alert("Passwords do not match!");

        axios.post('http://localhost:3000/users/register', { email, username, password })
            .then(res => {
                alert('Registration successful!');
                onClose();
            })
            .catch(err => alert(err.response?.data?.error || 'Error!'));
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className='register-body' onClick={e => e.stopPropagation()}>
                <section className='logo-close'>
                    <h3>Join Peak Music:</h3>
                    <IoIosClose id='close-btn' onClick={onClose}/>
                </section>
                <form className='register-form' onSubmit={handleSubmit}>
                    <label htmlFor="email">Email address:</label>
                    <input id='email' type="text" value={email} onChange={e => setEmail(e.target.value)} />
                    <label htmlFor="username">Username:</label>
                    <input id='username' type='text' maxLength='30' value={username} onChange={e => setUsername(e.target.value)} />
                    <label htmlFor="password">Password:</label>
                    <input id='password' type='password' maxLength='30' value={password} onChange={e => setPassword(e.target.value)} />
                    <label htmlFor="password-repeat">Repeat Password:</label>
                    <input id='password-repeat' type='password' maxLength='30' value={passwordRepeat} onChange={e => setPasswordRepeat(e.target.value)} />
                    <button type='submit' id='register-btn' onClick={handleSubmit}>Register</button>
                </form>
            </div>
        </div>

    );
}

export default RegisterModal;