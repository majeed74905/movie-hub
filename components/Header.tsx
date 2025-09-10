import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useSearch } from '../context/SearchContext';

const Header: React.FC = () => {
  const activeLinkStyle = {
    color: '#f59e0b',
  };
  const { searchTerm, setSearchTerm } = useSearch();

  return (
    <header className="bg-brand-dark/80 backdrop-blur-sm sticky top-0 z-50 shadow-lg shadow-brand-primary/10">
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-6">
          <Link to="/" className="text-2xl font-bold text-brand-primary tracking-wider">
            CineSphere
          </Link>
          <div className="hidden md:flex items-center space-x-6">
            <NavLink to="/" style={({ isActive }) => isActive ? activeLinkStyle : {}} className="text-gray-300 hover:text-brand-primary transition-colors duration-300">Home</NavLink>
            <NavLink to="/tickets" style={({ isActive }) => isActive ? activeLinkStyle : {}} className="text-gray-300 hover:text-brand-primary transition-colors duration-300">My Tickets</NavLink>
            <a href="#" className="text-gray-300 hover:text-brand-primary transition-colors duration-300">Offers</a>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="relative hidden sm:block">
            <input
              type="search"
              placeholder="Search movies..."
              aria-label="Search for movies"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-48 lg:w-64 px-4 py-2 pl-10 bg-brand-dark/50 border border-gray-600 rounded-full focus:outline-none focus:ring-2 focus:ring-brand-primary text-gray-200 placeholder-gray-400 transition-all duration-300 focus:w-64 lg:focus:w-72"
            />
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <Link to="/login" className="text-gray-300 hover:text-brand-primary transition-colors duration-300">Login</Link>
          <Link to="/register" className="bg-brand-primary text-brand-dark font-semibold py-2 px-4 rounded-md hover:bg-brand-secondary transition-all duration-300">
            Sign Up
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;