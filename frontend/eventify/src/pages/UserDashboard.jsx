// src/pages/UserDashboard.jsx
import React, { useState } from 'react';

const UserDashboard = () => {
  const [rezervacije, setRezervacije] = useState([
    { id: 101, usluga: 'Zlatni Bend Sarajevo', datum: '15.08.2026', status: 'Odobreno', cena: 1200 },
    { id: 102, usluga: 'Catering Premium Food', datum: '15.08.2026', status: 'Na čekanju', cena: 450 }
  ]);

  const otkaziRezervaciju = (id) => {
    if(window.confirm("Da li ste sigurni da želite otkazati ovu rezervaciju?")) {
      setRezervacije(rezervacije.filter(r => r.id !== id));
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-8 min-h-screen">
      <div className="mb-8">
        <h2 className="text-3xl font-black text-slate-900">Moja Kontrolna Tabla</h2>
        <p className="text-slate-500 text-sm">Pratite statuse vaših rezervacija i organizaciju događaja.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Lijeva strana - Profil */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm h-fit">
          <div className="text-center border-b pb-6">
            <div className="w-20 h-20 bg-indigo-100 rounded-full mx-auto flex items-center justify-center text-indigo-600 text-2xl font-bold mb-3">
              M
            </div>
            <h4 className="font-bold text-slate-800">Marko Marić</h4>
            <p className="text-xs text-slate-400">Korisnički nalog</p>
          </div>
          <div className="mt-4 space-y-2 text-sm text-slate-600">
            <p>⭐ Omiljene usluge: <span className="font-bold text-slate-800">3</span></p>
            <p>🔔 Obavještenja: <span className="font-bold text-indigo-600">Nova poruka</span></p>
          </div>
        </div>

        {/* Desna strana - Lista rezervacija */}
        <div className="md:col-span-2 space-y-4">
          <h3 className="text-xl font-bold text-slate-800 mb-2">Moje Rezervacije</h3>
          
          {rezervacije.map((rez) => (
            <div key={rez.id} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex justify-between items-center">
              <div>
                <h4 className="font-bold text-slate-800">{rez.usluga}</h4>
                <div className="flex items-center gap-4 mt-2 text-xs text-slate-400">
                  <span>📅 {rez.datum}</span>
                  <span>💰 {rez.cena} €</span>
                  <span className={`px-2 py-0.5 rounded-full font-bold ${rez.status === 'Odobreno' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                    {rez.status}
                  </span>
                </div>
              </div>
              <button 
                onClick={() => otkaziRezervaciju(rez.id)}
                className="text-xs font-bold text-rose-500 hover:bg-rose-50 px-3 py-2 rounded-xl transition border border-rose-100"
              >
                Otkazi
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;