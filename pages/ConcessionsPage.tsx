import React from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import { Concession } from '../types';
import ConcessionItem from '../components/booking/ConcessionItem';

const MOCK_CONCESSIONS: Concession[] = [
  { id: 1, name: 'Large Popcorn', price: 8.50, imageUrl: 'https://picsum.photos/seed/popcorn/200/200' },
  { id: 2, name: 'Large Soda', price: 6.00, imageUrl: 'https://picsum.photos/seed/soda/200/200' },
  { id: 3, name: 'Candy Box', price: 4.75, imageUrl: 'https://picsum.photos/seed/candy/200/200' },
  { id: 4, name: 'Nachos with Cheese', price: 7.25, imageUrl: 'https://picsum.photos/seed/nachos/200/200' },
];

const ConcessionsPage: React.FC = () => {
  const { bookingState, updateConcessionQuantity } = useBooking();
  const navigate = useNavigate();
  const { movie, seats, totalPrice, concessions } = bookingState;

  if (!movie || seats.length === 0) {
    return <Navigate to="/" replace />;
  }
  
  const handleProceedToPayment = () => {
    navigate('/payment');
  }

  return (
    <div className="animate-fade-in">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-brand-primary">Snacks & Concessions</h1>
        <p className="text-lg text-gray-400">Add some treats to your movie experience.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {MOCK_CONCESSIONS.map(item => {
            const cartItem = concessions.find(ci => ci.id === item.id);
            const quantity = cartItem ? cartItem.quantity : 0;
            return (
              <ConcessionItem 
                key={item.id} 
                item={item}
                quantity={quantity}
                onQuantityChange={(newQuantity) => updateConcessionQuantity(item, newQuantity)}
              />
            );
        })}
      </div>

       {/* Booking Summary */}
      <div className="w-full max-w-4xl mx-auto bg-brand-gray p-6 rounded-lg mt-12 sticky bottom-4 shadow-2xl border border-gray-700">
        <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
        <div className="flex justify-between items-center">
          <div>
            <p className="text-lg">Total Price: <span className="font-bold text-brand-primary">${totalPrice.toFixed(2)}</span></p>
             <p className="text-sm text-gray-400">{seats.length} Tickets + {concessions.reduce((acc,item) => acc+item.quantity,0)} Concession items</p>
          </div>
          <button 
            onClick={handleProceedToPayment}
            className="bg-brand-primary text-brand-dark font-bold py-3 px-8 rounded-md hover:bg-brand-secondary transition-all duration-300">
            Proceed to Payment
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConcessionsPage;