import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; 

const Navbar = () => {
  const { user, logout } = useAuth(); 
  const navigate = useNavigate();

  const handleLogout = () => {
    logout(); // Briše user-a iz AuthContext-a
    localStorage.removeItem('token'); 
    localStorage.removeItem('userEmail');
    
    // Preusmeri na početnu
    navigate('/'); 
    
    // Opciono: osveži stranicu da se odmah sklone svi zaštićeni elementi
    window.location.reload(); 
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-indigo-600 p-2 rounded-xl group-hover:rotate-12 transition-transform">
            <span className="text-white text-xl">✨</span>
          </div>
          <span className="text-xl font-black tracking-tighter text-slate-900">
            Evento<span className="text-indigo-600">Smart</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-sm font-bold text-slate-600 hover:text-indigo-600 transition">Početna</Link>
          <Link to="/smart-planner" className="text-sm font-bold text-slate-600 hover:text-indigo-600 transition">🚀 Smart Planer</Link>

          {user ? (
            <>
              {/* Opciono: Dodaj link ka profilu ili AdminPanelu ako je user admin */}
              {user.role === 'admin' && (
                <Link to="/admin" className="text-sm font-bold text-indigo-600">Admin Panel</Link>
              )}
              <button 
                onClick={handleLogout}
                className="text-sm font-bold text-red-600 hover:text-red-800 transition cursor-pointer"
              >
                Odjava
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm font-bold text-slate-600 hover:text-indigo-600 transition">Prijava</Link>
              <Link to="/register" className="bg-slate-900 text-white text-sm font-bold px-5 py-2.5 rounded-xl hover:bg-slate-800 transition shadow-lg shadow-slate-200">
                Registracija
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;