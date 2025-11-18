import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import useEvents from '../hooks/useEvents';
import '../App.css';

const EventDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getEventById } = useEvents();
  const event = getEventById(id);

  if (!event) {
    return (
      <div className="event-detail">
        <div className="error-message">
          <h2>Event tidak ditemukan</h2>
          <p>Event yang Anda cari tidak ada atau telah dihapus.</p>
          <Link to="/events" className="back-button">
            Kembali ke Daftar Event
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="event-detail">
      <button onClick={() => navigate(-1)} className="back-button">
        ← Kembali
      </button>

      <div className="event-detail-header">
        <h1>{event.name}</h1>
        <span className="event-category-badge">{event.category}</span>
      </div>

      <div className="event-detail-content">
        <div className="event-info">
          <div className="info-section">
            <h3>📅 Tanggal & Waktu</h3>
            <p>{event.date} | {event.time}</p>
          </div>

          <div className="info-section">
            <h3>📍 Lokasi</h3>
            <p>{event.location}</p>
          </div>

          <div className="info-section">
            <h3>🎤 Pembicara</h3>
            <p>{event.speaker}</p>
          </div>

          <div className="info-section">
            <h3>👥 Kuota Peserta</h3>
            <p>{event.registered} dari {event.capacity} peserta telah mendaftar</p>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${(event.registered / event.capacity) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="event-description">
          <h3>📝 Deskripsi Event</h3>
          <p>{event.description}</p>
        </div>

        <div className="event-actions">
          <button className="register-button">
            Daftar Event Ini
          </button>
          <Link to="/events" className="secondary-button">
            Lihat Event Lainnya
          </Link>
        </div>
      </div>
    </div>
  );
};

export default EventDetail;