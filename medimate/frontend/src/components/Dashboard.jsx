import React, { useState, useEffect } from 'react';
import API from '../api';

function Dashboard() {
  const [user, setUser] = useState({});
  const [appointments, setAppointments] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [err, setErr] = useState('');

  useEffect(() => {
    API.get('/auth/me')
      .then(res => setUser(res.data))
      .catch(() => setUser({}));

    API.get('/appointments')
      .then(res => setAppointments(res.data))
      .catch(() => setAppointments([]));
  }, []);

  useEffect(() => {
    if (user.role === 'doctor') {
      API.get(`/ratings?doctor_id=${user.user_id}`)
        .then(res => setRatings(res.data))
        .catch(() => setRatings([]));
    }
  }, [user]);

  return (
    <div>
      <h2>User Dashboard</h2>
      {user.name ? (
        <div>
          <b>Name:</b> {user.name} <br />
          <b>Email:</b> {user.email} <br />
          <b>Role:</b> {user.role}
        </div>
      ) : (
        <div>Loading profile...</div>
      )}

      {user.role === 'patient' && (
        <>
          <h3>Your Upcoming Appointments</h3>
          {appointments.length === 0 && <div>No appointments found.</div>}
          <ul>
            {appointments.filter(app => app.appointment_date >= new Date().toISOString().slice(0, 10)).map(app => (
              <li key={app.appointment_id || app.id}>
                With Doctor #{app.doctor_id} on {app.appointment_date} at {app.appointment_time}
                — Status: {app.status}
              </li>
            ))}
          </ul>
        </>
      )}

      {user.role === 'doctor' && (
        <>
          <h3>Ratings/Feedback Received</h3>
          {ratings.length === 0 && <div>No ratings found.</div>}
          <ul>
            {ratings.map(r =>
              <li key={r.id}>
                <b>Patient:</b> {r.patient_name || r.patient_id}<br />
                <b>Rating:</b> {r.rating} <br />
                <b>Feedback:</b> {r.feedback}
                <br /><span style={{ color: '#888', fontSize: '0.85em' }}>{new Date(r.created_at).toLocaleString()}</span>
              </li>
            )}
          </ul>
        </>
      )}

      {err && <div style={{ color: 'red' }}>{err}</div>}
    </div>
  );
}

export default Dashboard;
