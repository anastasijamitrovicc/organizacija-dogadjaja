import React from 'react';

const ReservationForm = ({ eventName }) => {
  
  const handleReserve = async () => {
    // 1. Provera da li je korisnik ulogovan
    const token = localStorage.getItem('token');
    const userEmail = localStorage.getItem('userEmail'); // OVO MORA BITI SAČUVANO PRI LOGOVANJU

    if (!token) {
      alert("Morate biti prijavljeni da biste rezervisali!");
      return;
    }

    if (!userEmail) {
      alert("Došlo je do greške sa podacima korisnika. Molimo ulogujte se ponovo.");
      return;
    }

    // 2. Slanje podataka na server
    try {
      const response = await fetch('http://localhost:5000/api/reservations/add', {
        method: 'POST',
        headers: { 
          'Authorization': `Bearer ${token}`, // Šaljemo token radi sigurnosti
          'Content-Type': 'application/json' 
        },
        body: JSON.stringify({ 
          userEmail: userEmail, // Šaljemo email koji će Admin videti
          eventName: eventName 
        })
      });

      if (response.ok) {
        alert("Rezervacija je uspešno poslata na odobrenje!");
      } else {
        alert("Greška pri slanju rezervacije.");
      }
    } catch (error) {
      console.error("Greška pri povezivanju sa serverom:", error);
    }
  };

  return (
    <button 
      onClick={handleReserve}
      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-200 cursor-pointer"
    >
      Rezerviši {eventName}
    </button>
  );
};

export default ReservationForm;