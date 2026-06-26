import React, { useState } from 'react';

const ServiceCard = ({ usluga }) => {
  const [prikaziDetalje, setPrikaziDetalje] = useState(false);

  // Baza slika - prva slika ide na karticu, obe idu u popup prozor
  const slikeUsluga = {
    1: [
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&auto=format&fit=crop&q=80'
    ],
    2: [
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&auto=format&fit=crop&q=80'
    ],
    3: [
      'https://images.unsplash.com/photo-1555244162-803834f70033?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&auto=format&fit=crop&q=80'
    ]
  };

  // Dodavanje lokacija za estetski detalj na kartici
  const lokacijeUsluga = {
    1: 'Sarajevo',
    2: 'Svečana Sala Grand, Vlasenica',
    3: 'Novi Sad'
  };

  const trenutneSlike = slikeUsluga[usluga.id] || [
    'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&auto=format&fit=crop&q=80'
  ];
  
  const lokacija = lokacijeUsluga[usluga.id] || 'Srbija';

  return (
    <>
      {/* MODERNA ESTETIČNA KARTICA */}
      <div 
        onClick={() => setPrikaziDetalje(true)}
        className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-all duration-300 cursor-pointer flex flex-col group"
      >
        {/* Kontejner za sliku sa zoom efektom */}
        <div className="h-48 w-full overflow-hidden relative">
          <img 
            src={trenutneSlike[0]} 
            alt={usluga.naziv} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {/* Bedž za kategoriju preko slike */}
          <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-[var(--color-primary)] text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider shadow-sm">
            {usluga.kategorija}
          </span>
        </div>

        {/* Sadržaj kartice */}
        <div className="p-6 flex-1 flex flex-col justify-between">
          <div>
            {/* Lokacija sa modernom malom ikonicom */}
            <div className="flex items-center gap-1.5 text-slate-400 text-xs mb-2 font-medium tracking-tight">
              <svg className="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
              </svg>
              {lokacija}
            </div>

            <h3 className="text-xl font-serif font-bold text-slate-800 mb-2 leading-snug group-hover:text-[var(--color-primary)] transition-colors">
              {usluga.naziv}
            </h3>
            <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed">
              {usluga.opis}
            </p>
          </div>

          {/* Donji info deo */}
          <div className="mt-6 pt-4 border-t border-slate-50 flex items-center justify-between">
            <div>
              <span className="text-[10px] text-slate-400 block uppercase tracking-wider font-semibold">Cena od</span>
              <span className="text-lg font-black text-slate-800">{usluga.cena} €</span>
            </div>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setPrikaziDetalje(true);
              }}
              className="text-xs font-semibold bg-slate-50 hover:bg-[var(--color-primary)] text-slate-700 hover:text-white px-4 py-2 rounded-lg transition-all duration-200 border border-slate-100 hover:border-[var(--color-primary)] cursor-pointer"
            >
              Detaljnije
            </button>
          </div>
        </div>
      </div>

      {/* POPUP PROZOR (OSTJE ISTI, SAMO SA USKLAĐENOM LOKACIJOM) */}
      {prikaziDetalje && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-100 overflow-hidden flex flex-col max-h-[90vh] animate-scaleIn">
            
            <div className="grid grid-cols-2 gap-2 p-4 bg-slate-50 h-64 overflow-hidden">
              {trenutneSlike.map((imgUrl, index) => (
                <img 
                  key={index}
                  src={imgUrl} 
                  alt={`${usluga.naziv} ${index}`} 
                  className="w-full h-full object-cover rounded-xl"
                />
              ))}
            </div>

            <div className="p-8 overflow-y-auto flex-1">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-[var(--color-primary)] bg-blue-50 px-3 py-1 rounded-full uppercase tracking-widest">
                  {usluga.kategorija}
                </span>
                <span className="text-2xl font-black text-slate-800">{usluga.cena} €</span>
              </div>

              <h3 className="text-3xl font-serif font-bold text-slate-900 mb-1">
                {usluga.naziv}
              </h3>
              
              <div className="flex items-center gap-1.5 text-slate-400 text-sm mb-4 font-medium">
                <svg className="w-4 h-4 text-[var(--color-primary)]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                {lokacija}
              </div>
              
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                {usluga.opis} Naš tim garantuje vrhunsku organizaciju, profesionalno ozvučenje/klimatizaciju i brigu o svakom gostu, prilagođavajući se budžetu koji ste zamislili kroz naš pametni planer.
              </p>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 mb-8">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Šta je uključeno u cenu:</h4>
                <ul className="text-xs text-slate-600 space-y-1.5">
                  <li>✓ Kompletna koordinacija protokola i satnice</li>
                  <li>✓ Tehnička oprema i profesionalno osoblje</li>
                  <li>✓ Besplatna konsultacija pre proslave</li>
                </ul>
              </div>

              <div className="flex gap-4 border-t border-slate-100 pt-6">
                <button 
                  onClick={() => setPrikaziDetalje(false)}
                  className="w-1/3 border border-slate-200 text-slate-500 font-semibold py-3 rounded-xl hover:bg-slate-50 transition text-sm cursor-pointer"
                >
                  Zatvori
                </button>
                
                <a 
                  href="/smart-planner"
                  className="w-2/3 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white font-semibold py-3 rounded-xl transition shadow-md text-sm cursor-pointer text-center flex items-center justify-center"
                >
                  Iskoristi u Smart Planeru →
                </a>
              </div>
            </div>

          </div>
        </div>
      )}
    </>
  );
};

export default ServiceCard;