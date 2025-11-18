import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import useEvents from '../hooks/useEvents';
import '../App.css';

const Events = () => {
  const { events, loading, addEvent } = useEvents();
  const [newEvent, setNewEvent] = useState({
    name: "",
    date: "",
    location: "",
    description: "",
    time: ""
  });
  const [showForm, setShowForm] = useState(false);

  const handleChange = (e) => {
    setNewEvent({ ...newEvent, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addEvent(newEvent);
    setNewEvent({ name: "", date: "", location: "", description: "", time: "" });
    setShowForm(false);
  };

  if (loading) {
    return <div className="loading">Memuat event...</div>;
  }

  return (
    <div className="events-page">
      <header className="page-header">
        <h1>Semua Event Kampus</h1>
        <p>Jelajahi berbagai event yang akan datang</p>
      </header>

      <div className="page-actions">
        <button 
          onClick={() => setShowForm(!showForm)}
          className="add-event-btn"
        >
          {showForm ? 'Batal' : '+ Tambah Event Baru'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="event-form">
          <h3>Tambah Event Baru</h3>
          <input
            type="text"
            name="name"
            placeholder="Nama Event"
            value={newEvent.name}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="date"
            placeholder="Tanggal Event (contoh: 25 Desember 2025)"
            value={newEvent.date}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="time"
            placeholder="Waktu (contoh: 09:00 - 16:00 WIB)"
            value={newEvent.time}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="location"
            placeholder="Lokasi Event"
            value={newEvent.location}
            onChange={handleChange}
            required
          />
          <textarea
            name="description"
            placeholder="Deskripsi Event"
            value={newEvent.description}
            onChange={handleChange}
            rows="3"
            required
          />
          <button type="submit">Tambah Event</button>
        </form>
      )}

      <div className="events-grid">
        {events.map((event) => (
          <div key={event.id} className="event-card">
            <div className="event-card-header">
              <h3>{event.name}</h3>
              <span className="event-category">{event.category}</span>
            </div>
            <div className="event-card-body">
              <p className="event-date">📅 {event.date} | ⏰ {event.time}</p>
              <p className="event-location">📍 {event.location}</p>
              <p className="event-description">{event.description.substring(0, 100)}...</p>
              <div className="event-stats">
                <span>👥 {event.registered}/{event.capacity} peserta</span>
              </div>
            </div>
            <div className="event-card-footer">
              <Link to={`/event/${event.id}`} className="detail-button">
                Lihat Detail
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Events;