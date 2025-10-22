import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../api';

function Navbar() {
  const [role, setRole] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    API.get('/auth/me')
      .then(res => setRole(res.data.role))
      .catch(() => setRole(''));
  }, []);

  return (
    <nav style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>
      <Link to="/dashboard" style={{ marginRight: '20px' }}>Dashboard</Link>
      <Link to="/posts" style={{ marginRight: '20px' }}>Posts</Link>
      {role === 'patient' && (
        <Link to="/appointments" style={{ marginRight: '20px' }}>Appointments</Link>
      )}
      <Link to="/chat" style={{ marginRight: '20px' }}>Chat</Link>
      <Link to="/comments" style={{ marginRight: '20px' }}>Comments</Link>
      <Link to="/ratings" style={{ marginRight: '20px' }}>Ratings</Link>
      <button onClick={() => { localStorage.removeItem('token'); navigate('/login'); }}>Logout</button>
    </nav>
  );
}

export default Navbar;
