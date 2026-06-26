import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [uloga, setUloga] = useState('user'); 
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, role: uloga})
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Neuspešna prijava');
      }

      // 1. Pozivamo login iz AuthContext-a
      login(uloga, email);
      
      // 2. Čuvamo token za autorizaciju
      if (data.token) {
        localStorage.setItem('token', data.token);
      }
      
      // 3. OVO JE KLJUČNA IZMENA: Čuvamo email i ulogu za kasniju upotrebu
      localStorage.setItem('userEmail', email);
      localStorage.setItem('userRole', uloga);

      // 4. Preusmeravanje
      navigate(uloga === 'admin' ? '/admin' : '/');

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto my-20 p-8 bg-white border border-slate-100 shadow-xl rounded-3xl">
      <h2 className="text-3xl font-black mb-2 text-slate-900 text-center">Dobrodošli nazad</h2>
      <p className="text-slate-400 text-sm mb-8 text-center">Prijavite se na svoj nalog</p>

      <div className="flex bg-slate-100 p-1 rounded-xl mb-6">
        <button 
          onClick={() => setUloga('user')}
          className={`flex-1 py-2 text-xs font-bold rounded-lg transition ${uloga === 'user' ? 'bg-white shadow text-slate-800' : 'text-slate-400'}`}
        >
          Korisnik
        </button>
        <button 
          onClick={() => setUloga('admin')}
          className={`flex-1 py-2 text-xs font-bold rounded-lg transition ${uloga === 'admin' ? 'bg-white shadow text-slate-800' : 'text-slate-400'}`}
        >
          Admin
        </button>
      </div>

      {error && <p className="text-red-500 text-xs text-center mb-4 font-bold">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Email</label>
          <input 
            type="email" 
            required
            className="w-full border border-slate-200 rounded-xl p-3 text-sm focus:border-indigo-500 outline-none transition"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        
        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Lozinka</label>
          <input 
            type="password" 
            required
            className="w-full border border-slate-200 rounded-xl p-3 text-sm focus:border-indigo-500 outline-none transition"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className={`w-full text-white py-3 rounded-xl font-bold transition shadow-md mt-4 ${
            loading ? 'bg-slate-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700'
          }`}
        >
          {loading ? 'Proveravam...' : (uloga === 'admin' ? 'Prijavi se kao Admin' : 'Prijavi se')}
        </button>
      </form>
    </div>
  );
};

export default Login;