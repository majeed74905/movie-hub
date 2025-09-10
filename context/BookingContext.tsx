import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { BookingState, BookingContextType, Movie, Showtime, Seat, SeatStatus, Concession, CartConcession } from '../types';

const TICKET_PRICE = 12.50;

const BookingContext = createContext<BookingContextType | undefined>(undefined);

type Action =
  | { type: 'SELECT_MOVIE'; payload: { movie: Movie; showtime: Showtime; date: Date } }
  | { type: 'TOGGLE_SEAT'; payload: { seat: Seat } }
  | { type: 'UPDATE_CONCESSION'; payload: { concession: Concession; quantity: number } }
  | { type: 'CLEAR_BOOKING' };

const initialState: BookingState = {
  seats: [],
  concessions: [],
  ticketPrice: 0,
  concessionPrice: 0,
  totalPrice: 0,
};

const calculatePrices = (seats: Seat[], concessions: CartConcession[]) => {
  const ticketPrice = seats.length * TICKET_PRICE;
  const concessionPrice = concessions.reduce((total, item) => total + item.price * item.quantity, 0);
  const totalPrice = ticketPrice + concessionPrice;
  return { ticketPrice, concessionPrice, totalPrice };
}

const bookingReducer = (state: BookingState, action: Action): BookingState => {
  switch (action.type) {
    case 'SELECT_MOVIE':
      return {
        ...initialState,
        movie: action.payload.movie,
        showtime: action.payload.showtime,
        date: action.payload.date,
      };
    case 'TOGGLE_SEAT': {
      const seat = action.payload.seat;
      const isSelected = state.seats.some(s => s.id === seat.id);
      let newSeats: Seat[];

      if (isSelected) {
        newSeats = state.seats.filter(s => s.id !== seat.id);
      } else {
        newSeats = [...state.seats, seat];
      }
      
      const prices = calculatePrices(newSeats, state.concessions);
      return { ...state, seats: newSeats, ...prices };
    }
    case 'UPDATE_CONCESSION': {
      const { concession, quantity } = action.payload;
      let newConcessions = [...state.concessions];
      const existingItemIndex = newConcessions.findIndex(item => item.id === concession.id);

      if (existingItemIndex > -1) {
        if (quantity > 0) {
          newConcessions[existingItemIndex].quantity = quantity;
        } else {
          newConcessions.splice(existingItemIndex, 1);
        }
      } else if (quantity > 0) {
        newConcessions.push({ ...concession, quantity });
      }

      const prices = calculatePrices(state.seats, newConcessions);
      return { ...state, concessions: newConcessions, ...prices };
    }
    case 'CLEAR_BOOKING':
      return initialState;
    default:
      return state;
  }
};

export const BookingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [bookingState, dispatch] = useReducer(bookingReducer, initialState);

  const selectMovie = (movie: Movie, showtime: Showtime, date: Date) => {
    dispatch({ type: 'SELECT_MOVIE', payload: { movie, showtime, date } });
  };

  const toggleSeat = (seat: Seat) => {
    dispatch({ type: 'TOGGLE_SEAT', payload: { seat } });
  };

  const updateConcessionQuantity = (concession: Concession, quantity: number) => {
    dispatch({ type: 'UPDATE_CONCESSION', payload: { concession, quantity }});
  }

  const clearBooking = () => {
    dispatch({ type: 'CLEAR_BOOKING' });
  };

  return (
    <BookingContext.Provider value={{ bookingState, selectMovie, toggleSeat, updateConcessionQuantity, clearBooking }}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = (): BookingContextType => {
  const context = useContext(BookingContext);
  if (context === undefined) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};