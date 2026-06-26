import React, { useState, useEffect } from 'react';

const AdminPanel = () => {
  const [rezervacije, setRezervacije] = useState([]);
  const [ucitavanje, setUcitavanje] = useState(true);
  const [greska, setGreska] = useState(null);

  const fetchRezervacije = async () => {
    setUcitavanje(true);
    setGreska(null);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/reservations', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) throw new Error(`Server vratio ${response.status}`);

      const data = await response.json();
      setRezervacije(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Greška:", err);
      setGreska("Nije moguće učitati rezervacije. Provjeri da li server radi.");
    } finally {
      setUcitavanje(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/reservations/${id}`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status })
      });

      if (!response.ok) throw new Error(`Greška ${response.status}`);

      // Osvježi tabelu nakon promjene
      fetchRezervacije();
    } catch (err) {
      alert("Greška pri ažuriranju statusa.");
      console.error(err);
    }
  };

  useEffect(() => {
    fetchRezervacije();
  }, []);

  const statusBoja = (status) => {
    if (status === 'Odobreno') return 'bg-green-100 text-green-800';
    if (status === 'Odbijeno') return 'bg-red-100 text-red-800';
    return 'bg-yellow-100 text-yellow-800';
  };

  if (ucitavanje) return (
    <div className="p-10 text-center text-gray-500">Učitavanje podataka...</div>
  );

  return (
    <div className="max-w-6xl mx-auto mt-10 p-5">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Admin Panel — Rezervacije</h1>
        <button
          onClick={fetchRezervacije}
          className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition"
        >
          ↻ Osveži
        </button>
      </div>

      {greska && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
          {greska}
        </div>
      )}

      {rezervacije.length === 0 && !greska ? (
        <div className="bg-yellow-50 p-4 border border-yellow-200 rounded-lg text-yellow-800">
          Nema rezervacija u bazi.
        </div>
      ) : (
        <table className="w-full bg-white shadow rounded-lg overflow-hidden border border-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 text-left text-sm text-gray-600">Email korisnika</th>
              <th className="p-4 text-left text-sm text-gray-600">Događaj</th>
              <th className="p-4 text-left text-sm text-gray-600">Status</th>
              <th className="p-4 text-left text-sm text-gray-600">Akcija</th>
            </tr>
          </thead>
          <tbody>
            {rezervacije.map((rez, index) => (
              <tr key={rez._id || index} className="border-t hover:bg-gray-50 transition">
                <td className="p-4 text-sm text-gray-600">
                  {rez.userEmail || rez.userId?.email || "N/A"}
                </td>
                <td className="p-4 text-sm">
                  {rez.eventName || "N/A"}
                </td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusBoja(rez.status)}`}>
                    {rez.status || "N/A"}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex gap-2">
                    {rez.status !== 'Odobreno' && (
                      <button
                        onClick={() => updateStatus(rez._id, 'Odobreno')}
                        className="px-3 py-1 text-xs font-medium bg-green-50 text-green-700 border border-green-200 rounded-lg hover:bg-green-100 transition"
                      >
                        ✓ Odobri
                      </button>
                    )}
                    {rez.status !== 'Odbijeno' && (
                      <button
                        onClick={() => updateStatus(rez._id, 'Odbijeno')}
                        className="px-3 py-1 text-xs font-medium bg-red-50 text-red-700 border border-red-200 rounded-lg hover:bg-red-100 transition"
                      >
                        ✕ Odbij
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminPanel;