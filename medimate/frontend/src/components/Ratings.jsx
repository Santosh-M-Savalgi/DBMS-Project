import React, { useState, useEffect } from 'react';
import API from '../api';

// List all ratings for a doctor and let a patient leave new feedback

function Ratings() {
  const [doctorId, setDoctorId] = useState('');
  const [appointmentId, setAppointmentId] = useState('');
  const [rating, setRating] = useState('');
  const [feedback, setFeedback] = useState('');
  const [ratings, setRatings] = useState([]);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  // Load ratings for a doctor
  const loadRatings = async () => {
    if (!doctorId) return;
    try {
      const res = await API.get(`/ratings?doctor_id=${doctorId}`);
      setRatings(res.data);
      setMsg('');
      setErr('');
    } catch (e) {
      setErr('Failed to load ratings.');
      setRatings([]);
    }
  };

  // Submit new feedback
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');
    setErr('');
    try {
      await API.post('/ratings', { doctor_id: doctorId, appointment_id: appointmentId, rating, feedback });
      setMsg('Feedback submitted!');
      setRating('');
      setFeedback('');
      loadRatings();
    } catch (e) {
      setErr('Failed to submit rating. Check doctor & appointment IDs.');
    }
  };

  return (
    <div>
      <h2>Doctor Ratings</h2>
      <div>
        <input
          type="number"
          placeholder="Doctor ID"
          value={doctorId}
          onChange={e => setDoctorId(e.target.value)}
        />
        <button onClick={loadRatings} disabled={!doctorId}>
          Load Ratings
        </button>
      </div>
      <h3>Leave Feedback</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="Appointment ID"
          value={appointmentId}
          onChange={e => setAppointmentId(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Rating (1-5)"
          value={rating}
          min="1"
          max="5"
          onChange={e => setRating(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Feedback"
          value={feedback}
          onChange={e => setFeedback(e.target.value)}
          required
        />
        <button type="submit">Submit Rating</button>
      </form>
      {msg && <div style={{ color: 'green' }}>{msg}</div>}
      {err && <div style={{ color: 'red' }}>{err}</div>}

      <h3>Feedbacks for Doctor #{doctorId}</h3>
      {ratings.length === 0 && <div>No ratings found.</div>}
      <ul>
        {ratings.map(r => (
          <li key={r.id}>
            <b>Patient:</b> {r.patient_name || r.patient_id} &nbsp; 
            <b>Rating:</b> {r.rating} &nbsp; 
            <b>Feedback:</b> {r.feedback} <br />
            <span style={{ color: '#888', fontSize: '0.85em' }}>
              {new Date(r.created_at).toLocaleString()}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Ratings;
