import React, { useState, useEffect } from 'react';
import authService from '../services/authService';
import api from '../api';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const currentUser = authService.getCurrentUser();
        if (!currentUser) {
          navigate('/login'); // Redirect to login if no user is logged in
          return;
        }
        const response = await api.get('/auth/profile'); // Assuming profile route is exposed via /api/auth
        setUserProfile(response.data);
      } catch (err) {
        setError('Failed to fetch profile: ' + (err.response?.data?.message || err.message));
        authService.logout(); // Log out if token is invalid/expired
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [navigate]);

  if (loading) {
    return <div>Loading profile...</div>;
  }

  if (error) {
    return <div style={{ color: 'red' }}>{error}</div>;
  }

  if (!userProfile) {
    return <div>No profile data found.</div>;
  }

  return (
    <div>
      <h2>User Profile</h2>
      <p><strong>Username:</strong> {userProfile.username}</p>
      <p><strong>First Name:</strong> {userProfile.firstName}</p>
      <p><strong>Last Name:</strong> {userProfile.lastName}</p>
      <p><strong>Email:</strong> {userProfile.email}</p>
      <p><strong>Active:</strong> {userProfile.isActive ? 'Yes' : 'No'}</p>
      {/* Display roles if available */}
      {userProfile.roles && userProfile.roles.length > 0 && (
        <div>
          <strong>Roles:</strong>
          <ul>
            {userProfile.roles.map(role => (
              <li key={role._id}>{role.name} ({role.description})</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Profile;
