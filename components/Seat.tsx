
import React from 'react';
import { Seat as SeatType, SeatStatus } from '../types';

interface SeatProps {
  seat: SeatType;
  onClick: (seat: SeatType) => void;
}

const Seat: React.FC<SeatProps> = ({ seat, onClick }) => {
  const getSeatClasses = () => {
    switch (seat.status) {
      case SeatStatus.AVAILABLE:
        return 'bg-gray-600 hover:bg-brand-primary cursor-pointer';
      case SeatStatus.SELECTED:
        return 'bg-brand-primary cursor-pointer ring-2 ring-offset-2 ring-offset-brand-gray ring-brand-primary';
      case SeatStatus.BOOKED:
        return 'bg-gray-800 cursor-not-allowed';
      default:
        return 'bg-gray-600';
    }
  };

  const handleClick = () => {
    if (seat.status !== SeatStatus.BOOKED) {
      onClick(seat);
    }
  };

  return (
    <div
      onClick={handleClick}
      className={`w-6 h-6 md:w-8 md:h-8 m-1 rounded-t-md transition-all duration-200 flex items-center justify-center text-xs text-white ${getSeatClasses()}`}
      aria-label={`Seat ${seat.id}`}
    >
    </div>
  );
};

export default Seat;
