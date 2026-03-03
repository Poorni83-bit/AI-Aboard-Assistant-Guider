// import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-navy text-softWhite flex justify-between items-center px-6 py-4 shadow-glow">
      <h1 className="text-2xl font-bold tracking-widest font-mono">Gradsynapse</h1>
      <div className="flex flex-wrap gap-6 text-base font-medium">
        <Link to="/" className="hover:text-[#64ffda] transition duration-300">Home</Link>
        <Link to="/dashboard" className="hover:text-[#64ffda] transition duration-300">Dashboard</Link>
        <Link to="/profile" className="hover:text-[#64ffda] transition duration-300">AI-Documentations</Link>
        <Link to="/college" className="hover:text-[#64ffda] transition duration-300">Colleges</Link>
        <Link to="/tracker" className="hover:text-[#64ffda] transition duration-300">Tracker</Link>
      </div>
    </nav>
  );
};

export default Navbar;
