import React, { useState, useEffect } from 'react';

const AdminReservations = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const token = localStorage.getItem('token');

  const loadReservations = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('http://localhost:5000/api/reservations', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!res.ok) throw new Error(`Greška: ${res.status}`);
      const data = await res.json();
      setReservations(data);
    } catch (err) {
      setError('Nije moguće učitati rezervacije. Proverite da li je server pokrenut.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const res = await fetch(`http://localhost:5000/api/reservations/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });
      if (!res.ok) throw new Error(`Greška: ${res.status}`);
      loadReservations(); // Osvezi tabelu
    } catch (err) {
      alert('Greška pri ažuriranju statusa.');
      console.error(err);
    }
  };

  useEffect(() => {
    loadReservations();
  }, []);

  const statusBadge = (status) => {
    const styles = {
      'Na čekanju': 'bg-yellow-100 text-yellow-800',
      'Odobreno':   'bg-green-100 text-green-800',
      'Odbijeno':   'bg-red-100 text-red-800',
    };
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${styles[status] || 'bg-gray-100 text-gray-800'}`}>
        {status}
      </span>
    );
  };

  const stats = {
    total:    reservations.length,
    pending:  reservations.filter(r => r.status === 'Na čekanju').length,
    approved: reservations.filter(r => r.status === 'Odobreno').length,
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">Rezervacije</h1>
        <button
          onClick={loadReservations}
          className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition"
        >
          ↻ Osveži
        </button>
      </div>

      {/* Statistike */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Ukupno',     value: stats.total,    color: 'text-gray-800' },
          { label: 'Na čekanju', value: stats.pending,  color: 'text-yellow-600' },
          { label: 'Odobreno',   value: stats.approved, color: 'text-green-600' },
        ].map(s => (
          <div key={s.label} className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-500 mb-1">{s.label}</p>
            <p className={`text-2xl font-semibold ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Greška */}
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
          {error}
        </div>
      )}

      {/* Tabela */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase">Email korisnika</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase">Događaj</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase">Akcija</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {loading ? (
              <tr><td colSpan={4} className="text-center py-10 text-gray-400">Učitavanje...</td></tr>
            ) : reservations.length === 0 ? (
              <tr><td colSpan={4} className="text-center py-10 text-gray-400">Nema rezervacija.</td></tr>
            ) : (
              reservations.map(r => (
                <tr key={r._id} className="hover:bg-gray-50 transition">
                  <td className="px-4 py-3 text-sm text-gray-600">{r.userEmail}</td>
                  <td className="px-4 py-3 text-sm text-gray-800">{r.eventName}</td>
                  <td className="px-4 py-3">{statusBadge(r.status)}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      {r.status !== 'Odobreno' && (
                        <button
                          onClick={() => updateStatus(r._id, 'Odobreno')}
                          className="px-3 py-1 text-xs font-medium bg-green-50 text-green-700 border border-green-200 rounded-lg hover:bg-green-100 transition"
                        >
                          ✓ Odobri
                        </button>
                      )}
                      {r.status !== 'Odbijeno' && (
                        <button
                          onClick={() => updateStatus(r._id, 'Odbijeno')}
                          className="px-3 py-1 text-xs font-medium bg-red-50 text-red-700 border border-red-200 rounded-lg hover:bg-red-100 transition"
                        >
                          ✕ Odbij
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminReservations;