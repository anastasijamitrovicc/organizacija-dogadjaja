import React from 'react';
import { Link } from 'react-router-dom';
import ServiceCard from '../components/ServiceCard';

const Home = () => {
  const usluge = [
    { id: 1, naziv: 'Zlatni Bend Sarajevo', kategorija: 'Muzika', cena: 1200, opis: 'Vrhunski repertoar za sve vrste proslava.' },
    { id: 2, naziv: 'Hotel Grand Sala', kategorija: 'Lokacije', cena: 2500, opis: 'Luksuzan ambijent za vaše vjenčanje.' },
    { id: 3, naziv: 'Premium Catering', kategorija: 'Ketering', cena: 450, opis: 'Specijaliteti koji oduševljavaju goste.' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero sekcija */}
      <header className="pt-24 pb-20 bg-white border-b border-slate-100 px-6 text-center">
        <h1 className="text-5xl md:text-6xl font-serif font-bold text-slate-800 mb-6 tracking-tight">
          Organizacija događaja <br />
          <span className="text-[var(--color-primary)] font-normal italic">sa stilom.</span>
        </h1>
        <p className="max-w-xl mx-auto text-sm text-slate-500 mb-10 leading-relaxed uppercase tracking-widest">
          Vaš lični asistent za savršeno planiranje
        </p>
        
        <Link 
          to="/smart-planner" 
          className="inline-block px-10 py-3.5 bg-[var(--color-primary)] text-white text-sm font-semibold rounded-lg shadow-md hover:bg-[var(--color-primary-hover)] transition-all transform hover:-translate-y-0.5"
        >
          Započni Planiranje
        </Link>
      </header>

      {/* Grid sa uslugama */}
      <main className="max-w-7xl mx-auto px-8 py-20">
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-xl font-serif font-bold text-slate-800 whitespace-nowrap">Preporučene usluge</h2>
          <div className="h-[1px] w-full bg-slate-200"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {usluge.map(u => (
            <ServiceCard key={u.id} usluga={u} />
          ))}
        </div>
      </main>
    </div>
  );
};

export default Home;