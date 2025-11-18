import { useState, useEffect } from 'react';

const useEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Data events yang lebih lengkap
  const initialEvents = [
    { 
      id: 1, 
      name: "Pelatihan NextLeader", 
      date: "23 Oktober 2025", 
      location: "Seketariatan Bem",
      description: "Pelatihan kepemimpinan untuk mahasiswa yang ingin berkembang menjadi pemimpin masa depan. Materi meliputi public speaking, manajemen tim, dan strategic thinking.",
      image: "/images/nextleader.jpg",
      category: "workshop",
      speaker: "Dr. Andi Wijaya",
      capacity: 50,
      registered: 45,
      time: "09:00 - 16:00 WIB"
    },
    { 
      id: 2, 
      name: "Lomba Menulis Cerpen", 
      date: "10 Oktober 2025", 
      location: "Fakultas FIB",
      description: "Kompetisi menulis cerpen untuk mengembangkan kreativitas dan bakat menulis mahasiswa. Tema: 'Digital Generation'.",
      image: "/images/cerpen.jpg",
      category: "competition",
      speaker: "Prof. Sari Dewi, M.Hum.",
      capacity: 100,
      registered: 78,
      time: "08:00 - 15:00 WIB"
    },
    { 
      id: 3, 
      name: "Seminar Teknologi Tani", 
      date: "23 November 2025", 
      location: "Fakultas Pertanian",
      description: "Seminar tentang penerapan teknologi modern dalam bidang pertanian untuk meningkatkan produktivitas dan efisiensi.",
      image: "/images/teknologi-tani.jpg",
      category: "seminar",
      speaker: "Ir. Bambang Santoso, M.Sc.",
      capacity: 200,
      registered: 120,
      time: "13:00 - 17:00 WIB"
    }
  ];

  useEffect(() => {
    // Simulasi loading data dari API
    const timer = setTimeout(() => {
      setEvents(initialEvents);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const addEvent = (newEvent) => {
    const eventWithId = {
      ...newEvent,
      id: events.length + 1,
      image: "/images/default-event.jpg",
      category: "general",
      capacity: 50,
      registered: 0
    };
    setEvents([...events, eventWithId]);
  };

  const getEventById = (id) => {
    return events.find(event => event.id === parseInt(id));
  };

  return {
    events,
    loading,
    addEvent,
    getEventById
  };
};

export default useEvents;