import React, { useState, useEffect } from 'react';

const SmartPlanner = () => {
  const [budget, setBudget] = useState(5000);
  const [tip, setTip] = useState('Svadba');
  const [aktivnaKategorija, setAktivnaKategorija] = useState('Sve');
  const [generisanPlan, setGenerisanPlan] = useState(null);
  const [greska, setGreska] = useState('');
  
  // Stanja za modale
  const [prikaziUspesanModal, setPrikaziUspesanModal] = useState(false);
  const [prikaziUpozorenjeModal, setPrikaziUpozorenjeModal] = useState(false);

  const bazaUsluga = [
    { id: 1, naziv: 'Zlatni Bend', kategorija: 'Muzika', cena: 1200, tipovi: ['Svadba', 'Rođendan'], lokacija: 'Sarajevo', slika: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400' },
    { id: 2, naziv: 'Austria Bend', kategorija: 'Muzika', cena: 800, tipovi: ['Svadba', 'Rođendan', 'Krštenje'], lokacija: 'Srbija', slika: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400' },
    { id: 3, naziv: 'DJ Shone', kategorija: 'Muzika', cena: 400, tipovi: ['Rođendan', 'Korporativna proslava'], lokacija: 'Novi Sad', slika: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=400' },
    { id: 4, naziv: 'Hotel Grand Sala', kategorija: 'Lokacije', cena: 2500, tipovi: ['Svadba', 'Korporativna proslava'], lokacija: 'Vlasenica', slika: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=400' },
    { id: 5, naziv: 'Svečana Sala Premium', kategorija: 'Lokacije', cena: 1800, tipovi: ['Svadba', 'Krštenje', 'Rođendan'], lokacija: 'Novi Sad', slika: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=400' },
    { id: 6, naziv: 'Restoran Bašta', kategorija: 'Lokacije', cena: 1000, tipovi: ['Rođendan', 'Krštenje'], lokacija: 'Novi Sad', slika: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400' },
    { id: 7, naziv: 'Premium Catering', kategorija: 'Ketering', cena: 1000, tipovi: ['Svadba', 'Korporativna proslava'], lokacija: 'Novi Sad', slika: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=400' },
    { id: 8, naziv: 'Standard Etno Ketering', kategorija: 'Ketering', cena: 600, tipovi: ['Svadba', 'Rođendan', 'Krštenje'], lokacija: 'Srbija', slika: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400' }
  ];

  // Provera da li je korisnik "doneo" uslugu sa početne strane
  useEffect(() => {
    const sacuvanaUsluga = localStorage.getItem('izabranaUslugaSaPocetne');
    if (sacuvanaUsluga) {
      const stavka = JSON.parse(sacuvanaUsluga);
      const pronadjenaStavka = bazaUsluga.find(u => u.id === stavka.id) || stavka;
      
      if (pronadjenaStavka.tipovi && pronadjenaStavka.tipovi.length > 0) {
        setTip(pronadjenaStavka.tipovi[0]);
      }

      setGenerisanPlan(prethodni => {
        const stariPlan = prethodni || { lokacija: null, muzika: null, ketering: null, ukupno: 0 };
        let noviPlan = { ...stariPlan };

        if (pronadjenaStavka.kategorija === 'Lokacije') noviPlan.lokacija = pronadjenaStavka;
        if (pronadjenaStavka.kategorija === 'Muzika') noviPlan.muzika = pronadjenaStavka;
        if (pronadjenaStavka.kategorija === 'Ketering') noviPlan.ketering = pronadjenaStavka;

        const lCena = noviPlan.lokacija?.cena || 0;
        const mCena = noviPlan.muzika?.cena || 0;
        const kCena = noviPlan.ketering?.cena || 0;
        noviPlan.ukupno = lCena + mCena + kCena;

        return noviPlan;
      });

      localStorage.removeItem('izabranaUslugaSaPocetne');
    }
  }, []);

  const dodajUPlan = (stavka) => {
    const trenutniPlan = generisanPlan || { lokacija: null, muzika: null, ketering: null, ukupno: 0 };
    let noviPlan = { ...trenutniPlan };
    
    if (stavka.kategorija === 'Lokacije') noviPlan.lokacija = stavka;
    if (stavka.kategorija === 'Muzika') noviPlan.muzika = stavka;
    if (stavka.kategorija === 'Ketering') noviPlan.ketering = stavka;

    const lCena = noviPlan.lokacija?.cena || 0;
    const mCena = noviPlan.muzika?.cena || 0;
    const kCena = noviPlan.ketering?.cena || 0;
    noviPlan.ukupno = lCena + mCena + kCena;

    setGenerisanPlan(noviPlan);
    
    if (noviPlan.ukupno > budget) {
      setGreska('Upozorenje: Prešli ste planirani budžet!');
    } else {
      setGreska('');
    }
  };

  const handleGenerisiPlan = () => {
    setGreska('');
    const odgovarajuceUsluge = bazaUsluga.filter(u => u.tipovi.includes(tip));
    const lokacije = odgovarajuceUsluge.filter(u => u.kategorija === 'Lokacije');
    const muzika = odgovarajuceUsluge.filter(u => u.kategorija === 'Muzika');
    const ketering = odgovarajuceUsluge.filter(u => u.kategorija === 'Ketering');

    let najboljaKombinacija = null;
    let maksimalnaPotrosnja = 0;

    for (let l of lokacije) {
      for (let m of muzika) {
        for (let k of ketering) {
          // Zadržavamo ono što je korisnik već odabrao
          if (generisanPlan?.lokacija && l.id !== generisanPlan.lokacija.id) continue;
          if (generisanPlan?.muzika && m.id !== generisanPlan.muzika.id) continue;
          if (generisanPlan?.ketering && k.id !== generisanPlan.ketering.id) continue;

          const ukupnaCena = l.cena + m.cena + k.cena;
          if (ukupnaCena <= budget && ukupnaCena > maksimalnaPotrosnja) {
            maksimalnaPotrosnja = ukupnaCena;
            najboljaKombinacija = { lokacija: l, muzika: m, ketering: k, ukupno: ukupnaCena };
          }
        }
      }
    }

    if (najboljaKombinacija) { 
      setGenerisanPlan(najboljaKombinacija); 
      setPrikaziUpozorenjeModal(false);
    } else { 
      setGreska('Nije moguće automatski dopuniti plan u okviru zadatog budžeta.'); 
    }
  };

  const proveriIRezervisi = () => {
    if (!generisanPlan) return;
    const imaSve = generisanPlan.lokacija && generisanPlan.muzika && generisanPlan.ketering;

    if (!imaSve) {
      setPrikaziUpozorenjeModal(true);
    } else {
      setPrikaziUspesanModal(true);
    }
  };

  const filtriranaPonuda = bazaUsluga.filter((item) => {
    const poklapaSeTip = item.tipovi.includes(tip);
    const poklapaSeKategorija = aktivnaKategorija === 'Sve' || item.kategorija === aktivnaKategorija;
    return poklapaSeTip && poklapaSeKategorija;
  });

  return (
    <div className="min-h-[calc(100vh-80px)] py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif font-bold text-slate-800">Smart Planer</h2>
          <div className="h-1 w-20 bg-[var(--color-primary)] mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col md:flex-row min-h-[630px]">
          
          {/* LEVA STRANA: PLANER */}
          <div className="p-10 md:w-1/2 border-r border-slate-100 bg-slate-50/30 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-serif font-bold text-slate-700 mb-4">1. Vaš plan proslave</h3>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Događaj</label>
                  <select 
                    className="w-full border border-slate-200 rounded-xl p-3 text-xs font-semibold outline-none focus:border-[var(--color-primary)] transition bg-white shadow-sm"
                    value={tip}
                    onChange={(e) => { setTip(e.target.value); setGenerisanPlan(null); }}
                  >
                    <option>Svadba</option>
                    <option>Rođendan</option>
                    <option>Krštenje</option>
                    <option>Korporativna proslava</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Budžet (€)</label>
                  <input type="number" className="w-full border border-slate-200 rounded-xl p-3 text-xs font-bold outline-none focus:border-[var(--color-primary)] transition bg-white shadow-sm" value={budget} onChange={(e) => setBudget(Number(e.target.value))} />
                </div>
              </div>

              <div className="space-y-3">
                {['Lokacija', 'Muzika', 'Ketering'].map((kat) => {
                  const odabrano = generisanPlan?.[kat === 'Lokacija' ? 'lokacija' : kat.toLowerCase()];
                  return (
                    <div key={kat} className={`p-4 rounded-xl border-2 border-dashed transition-all ${odabrano ? 'bg-white border-[var(--color-primary)] shadow-sm' : 'border-slate-200 opacity-60'}`}>
                      <div className="flex justify-between items-center">
                        <div>
                          <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-widest">{kat}</span>
                          <strong className={odabrano ? 'text-slate-800 text-sm' : 'text-slate-300 italic text-xs'}>{odabrano ? odabrano.naziv : `Odaberite ${kat.toLowerCase()} →`}</strong>
                        </div>
                        {odabrano && <span className="text-sm font-black text-[var(--color-primary)]">{odabrano.cena} €</span>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200/80 space-y-3 mt-6">
               <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-600 font-serif">Ukupno:</span>
                  <span className={`text-xl font-black ${generisanPlan?.ukupno > budget ? 'text-red-600' : 'text-[var(--color-primary)]'}`}>{generisanPlan?.ukupno || 0} €</span>
               </div>
               {greska && <p className="text-[10px] text-red-500 font-bold bg-red-50 p-2 rounded text-center border border-red-100">{greska}</p>}
               <div className="flex gap-2">
                 <button onClick={handleGenerisiPlan} className="w-1/3 bg-slate-800 text-white text-[10px] font-semibold py-2 rounded-lg transition hover:bg-slate-700">Dopuni AI-jem</button>
                 {generisanPlan?.ukupno > 0 && (
                   <button onClick={proveriIRezervisi} className="w-2/3 bg-emerald-600 text-white font-bold py-2.5 rounded-lg text-xs shadow hover:bg-emerald-700 transition">Potvrdi i rezerviši</button>
                 )}
               </div>
            </div>
          </div>

          {/* DESNA STRANA: KATALOG */}
          <div className="p-8 md:w-1/2 bg-white flex flex-col max-h-[650px]">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Katalog ponuda za {tip}</h4>
            <div className="flex flex-wrap gap-1.5 border-b border-slate-100 pb-4 mb-4">
              {['Sve', 'Lokacije', 'Muzika', 'Ketering'].map((kat) => (
                <button key={kat} onClick={() => setAktivnaKategorija(kat)} className={`text-[11px] font-bold px-3 py-1.5 rounded-lg transition cursor-pointer ${aktivnaKategorija === kat ? 'bg-[var(--color-primary)] text-white' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'}`}>{kat}</button>
              ))}
            </div>
            <div className="space-y-2.5 overflow-y-auto pr-1">
              {filtriranaPonuda.map((item) => (
                <div key={item.id} onClick={() => dodajUPlan(item)} className="group flex gap-4 p-3 rounded-xl border border-slate-100 hover:border-[var(--color-primary)] hover:bg-blue-50/20 transition cursor-pointer relative">
                  <img src={item.slika} alt="" className="w-14 h-14 object-cover rounded-lg shrink-0" />
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h5 className="font-bold text-slate-800 text-sm group-hover:text-[var(--color-primary)] transition-colors">{item.naziv}</h5>
                      <span className="text-xs font-black text-slate-700">{item.cena} €</span>
                    </div>
                    <div className="text-[10px] text-slate-400 mt-1">📍 {item.lokacija}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* MODAL: UPOZORENJE (OBAVEZNO ALL-INCLUSIVE) */}
      {prikaziUpozorenjeModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-md p-8 rounded-3xl text-center shadow-2xl border border-amber-100 animate-scaleIn">
            <div className="w-16 h-16 bg-amber-50 text-amber-500 rounded-full flex items-center justify-center text-2xl mx-auto mb-4 animate-bounce">!</div>
            <h3 className="text-2xl font-serif font-bold text-slate-800 mb-3">Aranžman nije potpun</h3>
            <p className="text-sm text-slate-500 mb-8 leading-relaxed">Da biste rezervisali termin preko Smart Planera, potrebno je da odaberete <strong>sve tri ključne usluge</strong>. <br/><br/> Dopustite našem AI asistentu da to uradi za vas u sekundi!</p>
            <div className="space-y-3">
              <button onClick={handleGenerisiPlan} className="w-full bg-[var(--color-primary)] text-white font-bold py-4 rounded-xl shadow-md hover:bg-[var(--color-primary-hover)] transition flex items-center justify-center gap-2">✨ Dopuni automatski</button>
              <button onClick={() => setPrikaziUpozorenjeModal(false)} className="w-full bg-slate-50 text-slate-600 font-semibold py-3 rounded-xl hover:bg-slate-100 transition">Vrati se i odaberi ručno</button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: USPEH */}
      {prikaziUspesanModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-md p-8 rounded-3xl text-center shadow-2xl border border-slate-50 animate-scaleIn">
            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center text-2xl mx-auto mb-4">✓</div>
            <h3 className="text-2xl font-serif font-bold text-slate-800 mb-2">Uspešno rezervisano!</h3>
            <p className="text-sm text-slate-500 mb-6">Vaša all-inclusive proslava je organizovana. Vidimo se!</p>
            <button onClick={() => setPrikaziUspesanModal(false)} className="w-full bg-slate-900 text-white py-3 rounded-xl text-sm font-semibold hover:bg-slate-800 transition">Sjajno</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SmartPlanner;