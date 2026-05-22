import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './RegisterPage.css'; // External CSS for beauty

function RegisterPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [statusMessage, setStatusMessage] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatusMessage('Registering...');

        try {
            const response = await fetch('http://localhost:8080/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username: username, password: password })
            });

            if (response.ok) {
                setStatusMessage('✅ Success! Redirecting to login...');
                setTimeout(() => {
                    navigate('/login');
                }, 2000);
            } else {
                // ✅ Robust Fix: Safely parse backend errors whether they are JSON or Text
                let errorMessage = 'Registration failed.';
                try {
                    const errorData = await response.json();
                    errorMessage = errorData.message || JSON.stringify(errorData);
                } catch {
                    // Fallback to text reading if the response isn't JSON
                    errorMessage = await response.text();
                }
                throw new Error(errorMessage);
            }
        } catch (error) {
            setStatusMessage(`❌ ${error.message}`);
        }
    };

    return (
        <div className="register-container">
            <div className="animated-bg"></div>

            <div className="register-card">
                <h2 className="register-title">Create Your Account</h2>
                <form onSubmit={handleSubmit} className="register-form">
                    <div className="form-group">
                        <label htmlFor="username">Username</label>
                        <input
                            type="text"
                            id="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="register-btn">Register</button>

                    <p className={`status ${statusMessage.includes('Success') ? 'success' : 'error'}`}>
                        {statusMessage}
                    </p>
                </form>

                <div className="login-link">
                    Already have an account? <Link to="/login">Log in here</Link>
                </div>
            </div>
        </div>
    );
}

export default RegisterPage;