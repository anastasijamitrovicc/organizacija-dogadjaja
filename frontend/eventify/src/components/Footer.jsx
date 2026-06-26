import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-100 py-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <span className="text-lg font-black text-slate-900">Evento<span className="text-indigo-600">Smart</span></span>
          <p className="text-sm text-slate-400 mt-1">© 2026 Sva prava zadržana.</p>
        </div>
        <div className="flex gap-8 text-sm font-bold text-slate-500 uppercase tracking-widest">
          <a href="https://www.instagram.com/" className="hover:text-indigo-600 transition">Instagram</a>
          <a href="https://www.facebook.com/" className="hover:text-indigo-600 transition">Facebook</a>
          
          {/* Ovde sam zamenila <a> sa <div> */}
          <div className="text-center md:text-left text-slate-500">
            <p className="text-xs font-bold text-slate-800">Smart Planer | Kontakt</p>
            <p className="text-[11px] mt-1 normal-case">
              Email: <a href="mailto:info@smartplaner.rs" className="hover:text-indigo-600">info@smartplaner.rs</a> 
              <span className="mx-2">|</span> 
              Tel: <a href="tel:+381601234567" className="hover:text-indigo-600">+381 60 123 4567</a>
            </p>
          </div>
          
        </div>
      </div>
    </footer>
  );
};

export default Footer;