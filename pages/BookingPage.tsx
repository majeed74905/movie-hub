import React, { useMemo } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import { Seat as SeatType, SeatStatus } from '../types';
import Seat from '../components/Seat';

const BookingPage: React.FC = () => {
  const { bookingState, toggleSeat } = useBooking();
  const navigate = useNavigate();

  const { movie, showtime, date, seats: selectedSeats, ticketPrice } = bookingState;

  const cinemaSeats = useMemo<SeatType[][]>(() => {
    // Generate a mock cinema layout
    const rows = 8;
    const cols = 12;
    const layout: SeatType[][] = [];
    for (let i = 0; i < rows; i++) {
      const row: SeatType[] = [];
      for (let j = 0; j < cols; j++) {
        // Leave aisles
        if (j === 2 || j === 9) {
           row.push({ id: `aisle-${i}-${j}`, status: -1 as any }); // Aisle
           continue;
        }

        const seatId = `${String.fromCharCode(65 + i)}${j + 1}`;
        const isSelected = selectedSeats.some(s => s.id === seatId);
        
        // Mock some booked seats
        const isBooked = Math.random() > 0.7 && !isSelected;

        row.push({
          id: seatId,
          status: isSelected ? SeatStatus.SELECTED : isBooked ? SeatStatus.BOOKED : SeatStatus.AVAILABLE,
        });
      }
      layout.push(row);
    }
    return layout;
  }, [selectedSeats]);

  if (!movie || !showtime || !date) {
    return <Navigate to="/" replace />;
  }
  
  const handleProceed = () => {
    if (selectedSeats.length > 0) {
      navigate('/concessions');
    } else {
      alert('Please select at least one seat.');
    }
  };

  return (
    <div className="flex flex-col items-center animate-fade-in">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold">{movie.title}</h1>
          <p className="text-lg text-gray-400">
            {date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })} at {showtime.time}
          </p>
           <p className="text-md text-gray-500">{showtime.theater}</p>
        </div>

        {/* Screen */}
        <div className="w-full h-2 bg-white rounded-lg mb-2 shadow-lg shadow-white/30" style={{ filter: 'blur(2px)' }}></div>
        <p className="text-center text-gray-400 mb-8">SCREEN</p>

        {/* Seats */}
        <div className="flex flex-col items-center mb-8">
          {cinemaSeats.map((row, rowIndex) => (
            <div key={rowIndex} className="flex">
              {row.map((seat) =>
                seat.status === -1 ? 
                <div key={seat.id} className="w-6 h-6 md:w-8 md:h-8 m-1" /> :
                <Seat key={seat.id} seat={seat} onClick={() => toggleSeat({id: seat.id, status: SeatStatus.AVAILABLE})} />
              )}
            </div>
          ))}
        </div>
        
        {/* Legend */}
        <div className="flex justify-center space-x-6 my-6 text-sm">
          <div className="flex items-center space-x-2"><div className="w-4 h-4 rounded-t-sm bg-gray-600"></div><span>Available</span></div>
          <div className="flex items-center space-x-2"><div className="w-4 h-4 rounded-t-sm bg-brand-primary"></div><span>Selected</span></div>
          <div className="flex items-center space-x-2"><div className="w-4 h-4 rounded-t-sm bg-gray-800"></div><span>Booked</span></div>
        </div>
      </div>

      {/* Booking Summary */}
      <div className="w-full max-w-4xl bg-brand-gray p-6 rounded-lg mt-8 sticky bottom-4 shadow-2xl border border-gray-700">
        <h2 className="text-2xl font-bold mb-4">Ticket Summary</h2>
        <div className="flex justify-between items-center">
          <div>
            <p className="text-lg">Seats: <span className="font-bold text-brand-primary">{selectedSeats.map(s => s.id).join(', ') || 'None'}</span></p>
            <p className="text-lg">Total for Tickets: <span className="font-bold text-brand-primary">${ticketPrice.toFixed(2)}</span></p>
          </div>
          <button 
            onClick={handleProceed}
            disabled={selectedSeats.length === 0}
            className="bg-brand-primary text-brand-dark font-bold py-3 px-8 rounded-md hover:bg-brand-secondary transition-all duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed">
            Add Concessions
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;