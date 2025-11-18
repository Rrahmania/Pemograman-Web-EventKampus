import React from 'react';
import { Link } from 'react-router-dom';
import useEvents from '../hooks/useEvents';
import '../App.css';

const Home = () => {
  const { events, loading } = useEvents();

  return (
    <div className="home">
      <header className="app-header">
        <h1>Daftar Event Kampus</h1>
        <p>Jadwal Event Kampus Universitas</p>
      </header>

      <div className="hero-section">
        <h2>Selamat Datang di Portal Event Kampus</h2>
        <p>Temukan berbagai event menarik yang akan diselenggarakan di kampus kita</p>
        <Link to="/events" className="cta-button">
          Lihat Semua Event
        </Link>
      </div>

      {!loading && (
        <div className="featured-events">
          <h3>Event Terbaru</h3>
          <div className="events-preview">
            {events.slice(0, 2).map(event => (
              <div key={event.id} className="event-preview-card">
                <h4>{event.name}</h4>
                <p>📅 {event.date}</p>
                <p>📍 {event.location}</p>
                <Link to={`/event/${event.id}`} className="detail-link">
                  Lihat Detail →
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;