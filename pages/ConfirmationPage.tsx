import React, { useEffect } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';

const ConfirmationPage: React.FC = () => {
  const { bookingState, clearBooking } = useBooking();
  const { movie, showtime, date, seats, concessions, totalPrice } = bookingState;

  useEffect(() => {
    // Using a timeout to clear the booking so the user can see the details
    // before being redirected if they refresh the page.
    const timer = setTimeout(() => {
      clearBooking();
    }, 300000); // 5 minutes

    return () => {
      clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!movie || !showtime || seats.length === 0) {
    // Redirect if essential booking info is missing.
    // This state could be reached if the user navigates here directly or after the state is cleared.
    return <Navigate to="/" replace />;
  }

  return (
    <div className="max-w-2xl mx-auto text-center bg-brand-gray p-8 rounded-lg shadow-lg animate-fade-in">
      <h1 className="text-3xl font-bold text-brand-primary mb-4">Booking Confirmed!</h1>
      <p className="text-gray-300 mb-8">Your e-tickets and receipt have been sent to your email address.</p>

      <div className="text-left bg-brand-dark/50 p-6 rounded-lg border border-gray-700">
        <h2 className="text-2xl font-bold mb-4">{movie.title}</h2>
        <div className="grid grid-cols-2 gap-y-4 gap-x-2 text-gray-300">
          <div>
            <p className="font-semibold">Date</p>
            <p>{date?.toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric' })}</p>
          </div>
           <div>
            <p className="font-semibold">Showtime</p>
            <p>{showtime.time}</p>
          </div>
          <div>
            <p className="font-semibold">Theater</p>
            <p>{showtime.theater}</p>
          </div>
          <div>
            <p className="font-semibold">Seats</p>
            <p className="text-brand-primary font-bold">{seats.map(s => s.id).join(', ')}</p>
          </div>

          {concessions.length > 0 && (
            <div className="col-span-2 mt-4 pt-4 border-t border-gray-600">
              <p className="font-semibold mb-2">Concessions</p>
              <ul>
                {concessions.map(item => (
                  <li key={item.id} className="flex justify-between">
                    <span>{item.name} x{item.quantity}</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          
          <div className="col-span-2 mt-4 pt-4 border-t border-gray-600">
            <p className="font-semibold text-xl">Total Price</p>
            <p className="text-brand-primary font-bold text-2xl">${totalPrice.toFixed(2)}</p>
          </div>
        </div>
        <div className="mt-8 flex justify-center">
            {/* Mock QR Code */}
            <div className="w-40 h-40 bg-white p-2 rounded-lg">
                <img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=CineSphereBooking:${movie.title}-${seats.map(s=>s.id).join('')}`} alt="QR Code" />
            </div>
        </div>
      </div>
      
      <Link 
        to="/" 
        className="inline-block mt-8 bg-brand-primary text-brand-dark font-semibold py-3 px-6 rounded-md hover:bg-brand-secondary transition-all duration-300">
        Back to Home
      </Link>
    </div>
  );
};

export default ConfirmationPage;