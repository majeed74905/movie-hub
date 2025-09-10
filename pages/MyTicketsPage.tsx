import React from 'react';
import { Link } from 'react-router-dom';

const MyTicketsPage: React.FC = () => {
  return (
    <div className="text-center mt-16 animate-fade-in">
      <h1 className="text-4xl font-bold text-brand-primary mb-4">My Tickets</h1>
      <p className="text-lg text-gray-300 mb-8">
        This is where your booked tickets and history will appear.
      </p>
      <div className="bg-brand-gray p-8 rounded-lg max-w-md mx-auto">
         <h2 className="text-2xl font-semibold mb-4">No Tickets Yet!</h2>
         <p className="text-gray-400">
            It looks like you haven't booked any tickets. Why not check out what's currently showing?
         </p>
         <Link
            to="/"
            className="inline-block mt-6 bg-brand-primary text-brand-dark font-semibold py-2 px-6 rounded-md hover:bg-brand-secondary transition-all duration-300"
         >
            Browse Movies
        </Link>
      </div>
    </div>
  );
};

export default MyTicketsPage;
