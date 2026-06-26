import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // Povezivanje sa kontekstom

const Register = () => {
  const [formData, setFormData] = useState({ email: '', password: '', role: 'user' });
  const navigate = useNavigate();
  const { login } = useAuth(); // Uzimamo funkciju za postavljanje usera

  const handleRegister = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        // 1. Čuvamo token za API pozive
        localStorage.setItem('token', data.token);
        
        // 2. Ažuriramo AuthContext (ovo će odmah ažurirati Navbar)
        login(formData.role, formData.email); 
        
        alert("Uspešno ste registrovani i prijavljeni!");
        navigate('/'); 
      } else {
        alert("Greška: " + data.message);
      }
    } catch (error) {
      console.error("Greška:", error);
      alert("Došlo je do greške pri povezivanju sa serverom.");
    }
  };

  return (
    <div className="max-w-md mx-auto my-20 p-8 bg-white border border-slate-100 shadow-xl rounded-3xl">
      <h2 className="text-3xl font-black mb-6 text-slate-900 text-center">Kreirajte nalog</h2>
      <form className="space-y-4" onSubmit={handleRegister}>
        <div>
          <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Email adresa</label>
          <input 
            type="email" 
            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-indigo-500" 
            placeholder="marko@email.com"
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Lozinka</label>
          <input 
            type="password" 
            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-indigo-500" 
            placeholder="••••••••"
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            required
          />
        </div>
        <button type="submit" className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition mt-2 shadow-lg shadow-indigo-100">
          Registruj se
        </button>
      </form>
      <p className="text-xs text-center text-slate-400 mt-6">Već imate nalog? <Link to="/login" className="text-indigo-600 font-bold hover:underline">Prijavite se</Link></p>
    </div>
  );
};

export default Register;