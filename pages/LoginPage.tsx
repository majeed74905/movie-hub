
import React from 'react';
import { Link } from 'react-router-dom';

const LoginPage: React.FC = () => {
  return (
    <div className="max-w-md mx-auto mt-10">
      <div className="bg-brand-gray p-8 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-center text-brand-primary mb-8">Login to CineSphere</h2>
        <form>
          <div className="mb-4">
            <label htmlFor="email" className="block text-gray-300 mb-2">Email Address</label>
            <input 
              type="email" 
              id="email" 
              className="w-full px-3 py-2 bg-brand-dark border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-primary" 
              placeholder="you@example.com"
            />
          </div>
          <div className="mb-6">
            <label htmlFor="password" className="block text-gray-300 mb-2">Password</label>
            <input 
              type="password" 
              id="password" 
              className="w-full px-3 py-2 bg-brand-dark border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-primary"
              placeholder="••••••••"
            />
          </div>
          <button 
            type="submit" 
            className="w-full bg-brand-primary text-brand-dark font-semibold py-2 px-4 rounded-md hover:bg-brand-secondary transition-all duration-300"
          >
            Login
          </button>
        </form>
        <p className="text-center text-gray-400 mt-6">
          Don't have an account? <Link to="/register" className="text-brand-primary hover:underline">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
