import React, { useEffect, useState } from 'react';
import API from '../api';

function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [doctorId, setDoctorId] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [notes, setNotes] = useState('');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  // Load current user's appointments
  useEffect(() => {
    API.get('/appointments')
      .then(res => setAppointments(res.data))
      .catch(() => setAppointments([]));
  }, []);

  // Handler for booking a new appointment
  const handleBook = async (e) => {
    e.preventDefault();
    setMsg('');
    setErr('');
    try {
      await API.post('/appointments', {
        doctor_id: doctorId,
        appointment_date: date,
        appointment_time: time,
        notes,
      });
      setMsg('Appointment booked!');
      setDoctorId('');
      setDate('');
      setTime('');
      setNotes('');
      // Reload appointments
      const res = await API.get('/appointments');
      setAppointments(res.data);
    } catch (error) {
      setErr('Booking failed. Check doctor ID and fields.');
    }
  };

  return (
    <div>
      <h2>Appointments</h2>
      <form onSubmit={handleBook}>
        <input
          type="number"
          placeholder="Doctor ID"
          value={doctorId}
          onChange={e => setDoctorId(e.target.value)}
          required
        />
        <input
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
          required
        />
        <input
          type="time"
          value={time}
          onChange={e => setTime(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Notes"
          value={notes}
          onChange={e => setNotes(e.target.value)}
          required
        />
        <button type="submit">Book Appointment</button>
      </form>
      {msg && <div style={{ color: 'green' }}>{msg}</div>}
      {err && <div style={{ color: 'red' }}>{err}</div>}

      <h3>Your Appointments</h3>
      {appointments.length === 0 && <div>No appointments found.</div>}
      {appointments.map(app => (
        <div key={app.appointment_id || app.id} style={{ border: '1px solid #eee', margin: '8px', padding: '8px' }}>
          <div>With doctor #{app.doctor_id}, On {app.appointment_date} at {app.appointment_time}</div>
          <div>Status: {app.status}</div>
          <div>Notes: {app.notes}</div>
        </div>
      ))}
    </div>
  );
}

export default Appointments;
