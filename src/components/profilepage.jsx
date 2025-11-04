import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './ProfilePage.css';

function ProfilePage() {
    const [oldPassword, setOldPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [statusMessage, setStatusMessage] = useState('');
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [username, setUsername] = useState('');
    const navigate = useNavigate();
    const token = localStorage.getItem('jwtToken');

    useEffect(() => {
        if (!token) {
            navigate('/login');
        }

        // Get username from localStorage
        const storedUser = localStorage.getItem('username');
        if (storedUser) setUsername(storedUser);
    }, [token, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatusMessage('Updating...');

        const passwordData = { oldPassword, newPassword };

        try {
            const response = await fetch('http://localhost:8080/api/users/change-password', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(passwordData)
            });

            const responseText = await response.text();

            if (response.ok) {
                setStatusMessage('✅ Password updated successfully!');
                setOldPassword('');
                setNewPassword('');
            } else {
                throw new Error(responseText || '❌ Failed to change password.');
            }
        } catch (error) {
            setStatusMessage(error.message);
        }
    };

    const toggleDarkMode = () => {
        setIsDarkMode(!isDarkMode);
        document.body.classList.toggle('dark-mode', !isDarkMode);
    };

    return (
        <div className={`profile-container ${isDarkMode ? 'dark' : ''}`}>
            <div className="animated-bg"></div>

            <div className="profile-card">
                <div className="profile-header">
                    <h2>👋 Welcome, {username || 'User'}</h2>
                    <button className="dark-toggle" onClick={toggleDarkMode}>
                        {isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="profile-form">
                    <h3>Change Your Password</h3>

                    <div className="form-group">
                        <label htmlFor="oldPassword">Old Password</label>
                        <input
                            type="password"
                            id="oldPassword"
                            value={oldPassword}
                            onChange={(e) => setOldPassword(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="newPassword">New Password</label>
                        <input
                            type="password"
                            id="newPassword"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="update-btn">Update Password</button>

                    <p className={`status-msg ${statusMessage.includes('successfully') ? 'success' : 'error'}`}>
                        {statusMessage}
                    </p>

                    <div className="back-link">
                        <Link to="/home">← Back to Home</Link>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default ProfilePage;
