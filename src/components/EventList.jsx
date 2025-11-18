import React, { useState } from "react";

function EventList() {
  const [events, setEvents] = useState([
    { id: 1, name: "Pelatihan NextLeader", date: "23 Oktober 2025", location: "Seketariatan Bem" },
    { id: 2, name: "Lomba Menulis Cerpen", date: "10 Oktober 2025", location: "Fakultas Fib" },
    { id: 3, name: "Seminar Teknologi Tani", date: "23 November 2025", location: "Fakultas Pertanian" },
  ]);

  const [newEvent, setNewEvent] = useState({
    name: "",
    date: "",
    location: "",
  });

  const handleChange = (e) => {
    setNewEvent({ ...newEvent, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextId = events.length + 1;
    setEvents([...events, { id: nextId, ...newEvent }]);
    setNewEvent({ name: "", date: "", location: "" });
  };

  return (
    <div style={{ maxWidth: "500px", margin: "0 auto" }}>
      <h2>Daftar Event</h2>
      {events.map((event) => (
        <div
          key={event.id}
          style={{
            border: "1px solid #0c43b8ff",
            borderRadius: "8px",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <h3>{event.name}</h3>
          <p>Tanggal: {event.date}</p>
          <p>Lokasi: {event.location}</p>
        </div>
      ))}

      <h3>Tambah Event Baru</h3>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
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
          placeholder="Tanggal Event"
          value={newEvent.date}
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
        <button type="submit">Tambah Event</button>
      </form>
    </div>
  );
}

export default EventList;